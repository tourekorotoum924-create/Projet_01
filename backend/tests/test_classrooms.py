"""Classes : création, code d'invitation, adhésion des élèves, droits et tableau de bord (MongoDB et Redis réels)."""

from tests.helpers import build_course, login_with_role, new_client, submit


async def _user(name: str, role: str):
    c = new_client()
    await login_with_role(c, name, role)
    return c


async def _classroom(teacher, course_ids, name="Terminale C1"):
    r = await teacher.post("/api/classrooms/", json={"name": name, "course_ids": course_ids})
    assert r.status_code == 201, r.text
    return r.json()


async def test_teacher_creates_classroom_with_code():
    t = await _user("prof", "instructor")
    ids = await build_course(t)
    room = await _classroom(t, [ids["course"], ids["course"]])  # doublon retiré
    assert len(room["join_code"]) == 6
    assert [c["id"] for c in room["courses"]] == [ids["course"]]
    assert room["student_count"] == 0

    listed = (await t.get("/api/classrooms/")).json()
    assert [r["id"] for r in listed] == [room["id"]]


async def test_student_cannot_create_or_manage():
    student = await _user("eleve", "student")
    assert (await student.post("/api/classrooms/", json={"name": "X"})).status_code == 403
    assert (await student.get("/api/classrooms/")).status_code == 403


async def test_other_teacher_cannot_see_or_edit():
    t = await _user("prof", "instructor")
    room = await _classroom(t, [])
    other = await _user("autre", "instructor")
    assert (await other.get(f"/api/classrooms/{room['id']}")).status_code == 403
    assert (await other.get(f"/api/classrooms/{room['id']}/dashboard")).status_code == 403
    assert (
        await other.put(f"/api/classrooms/{room['id']}", json={"name": "Pirate"})
    ).status_code == 403
    assert (await other.delete(f"/api/classrooms/{room['id']}")).status_code == 403
    assert (await other.get("/api/classrooms/")).json() == []


async def test_cannot_assign_someone_elses_draft_course():
    owner = await _user("prof", "instructor")
    draft = (
        await owner.post(
            "/api/courses/", json={"title": "Brouillon", "description": "d", "category": "maths"}
        )
    ).json()
    other = await _user("autre", "instructor")
    r = await other.post("/api/classrooms/", json={"name": "C", "course_ids": [draft["id"]]})
    assert r.status_code == 403
    # Un cours publié du catalogue, lui, peut être affecté par n'importe quel enseignant
    ids = await build_course(owner)
    assert (
        await other.post("/api/classrooms/", json={"name": "C", "course_ids": [ids["course"]]})
    ).status_code == 201


async def test_join_with_code_then_leave():
    t = await _user("prof", "instructor")
    ids = await build_course(t)
    room = await _classroom(t, [ids["course"]])
    student = await _user("eleve", "student")

    code = room["join_code"]
    messy = f" {code[:3].lower()}-{code[3:]} "  # recopié à la main
    r = await student.post("/api/classrooms/join", json={"code": messy})
    assert r.status_code == 200, r.text
    view = r.json()
    assert "join_code" not in view and view["teacher_name"] == "prof"
    assert view["courses"][0]["enrolled"] is False

    # Rejoindre deux fois n'est pas une erreur
    assert (await student.post("/api/classrooms/join", json={"code": code})).status_code == 200
    assert [c["id"] for c in (await student.get("/api/classrooms/mine")).json()] == [room["id"]]
    assert (await t.get(f"/api/classrooms/{room['id']}")).json()["student_count"] == 1

    assert (await student.post(f"/api/classrooms/{room['id']}/leave")).status_code == 204
    assert (await student.get("/api/classrooms/mine")).json() == []


async def test_bad_code_archived_class_and_own_class():
    t = await _user("prof", "instructor")
    room = await _classroom(t, [])
    student = await _user("eleve", "student")
    assert (await student.post("/api/classrooms/join", json={"code": "ZZZZZZ"})).status_code == 404
    assert (
        await t.post("/api/classrooms/join", json={"code": room["join_code"]})
    ).status_code == 409

    assert (
        await t.put(f"/api/classrooms/{room['id']}", json={"archived": True})
    ).status_code == 200
    assert (
        await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    ).status_code == 404


async def test_new_code_invalidates_old_one():
    t = await _user("prof", "instructor")
    room = await _classroom(t, [])
    fresh = (await t.post(f"/api/classrooms/{room['id']}/code")).json()
    assert fresh["join_code"] != room["join_code"]
    student = await _user("eleve", "student")
    assert (
        await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    ).status_code == 404
    assert (
        await student.post("/api/classrooms/join", json={"code": fresh["join_code"]})
    ).status_code == 200


async def test_teacher_removes_student():
    t = await _user("prof", "instructor")
    room = await _classroom(t, [])
    student = await _user("eleve", "student")
    await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    detail = (await t.get(f"/api/classrooms/{room['id']}")).json()
    uid = detail["students"][0]["user_id"]
    assert detail["students"][0]["username"] == "eleve"
    assert (await t.delete(f"/api/classrooms/{room['id']}/students/{uid}")).status_code == 204
    assert (await student.get("/api/classrooms/mine")).json() == []


async def test_dashboard_reflects_progress_and_quiz_results():
    t = await _user("prof", "instructor")
    ids = await build_course(t)
    room = await _classroom(t, [ids["course"]])

    good = await _user("awa", "student")
    weak = await _user("bakary", "student")
    idle = await _user("cheick", "student")
    for s in (good, weak, idle):
        assert (
            await s.post("/api/classrooms/join", json={"code": room["join_code"]})
        ).status_code == 200

    for s, answer in ((good, "4"), (weak, "3")):
        enrollment_id = (
            await s.post("/api/enrollments/", json={"course_id": ids["course"]})
        ).json()["id"]
        assert (await submit(s, ids, enrollment_id, answer)).status_code == 200
    await good.post(f"/api/progress/lessons/{ids['lesson']}/complete")

    r = await t.get(f"/api/classrooms/{room['id']}/dashboard")
    assert r.status_code == 200, r.text
    board = r.json()
    status = {row["username"]: row["status"] for row in board["students"]}
    assert status == {"awa": "ok", "bakary": "struggling", "cheick": "not_started"}
    assert board["students"][0]["username"] == "bakary"  # à aider en premier
    assert board["summary"]["students"] == 3 and board["summary"]["struggling"] == 1
    assert board["chapters"] and board["chapters"][0]["chapter_title"] == "M1"
    assert board["chapters"][0]["success_rate"] == 50.0


async def test_delete_classroom_keeps_student_enrollments():
    t = await _user("prof", "instructor")
    ids = await build_course(t)
    room = await _classroom(t, [ids["course"]])
    student = await _user("eleve", "student")
    await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    await student.post("/api/enrollments/", json={"course_id": ids["course"]})

    assert (await t.delete(f"/api/classrooms/{room['id']}")).status_code == 204
    assert (await student.get("/api/classrooms/mine")).json() == []
    assert len((await student.get("/api/enrollments/me")).json()) == 1
