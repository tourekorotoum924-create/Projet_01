from tests.helpers import build_course, login_with_role, new_client


async def _teacher(name="prof"):
    c = new_client()
    await login_with_role(c, name, "instructor")
    return c


async def test_duplicate_course_is_a_draft_with_content():
    t = await _teacher()
    ids = await build_course(t)
    r = await t.post(f"/api/courses/{ids['course']}/duplicate")
    assert r.status_code == 201, r.text
    copy = r.json()
    assert copy["id"] != ids["course"] and copy["active"] is False
    assert copy["title"].endswith("(copie)")
    modules = (await t.get(f"/api/modules/course/{copy['id']}")).json()
    assert len(modules) == 1
    lessons = (await t.get(f"/api/lessons/module/{modules[0]['id']}")).json()
    assert len(lessons) == 1


async def test_other_teacher_cannot_duplicate_or_archive():
    t = await _teacher()
    ids = await build_course(t)
    other = await _teacher("autre")
    assert (await other.post(f"/api/courses/{ids['course']}/duplicate")).status_code == 403
    assert (await other.patch(f"/api/courses/{ids['course']}/archive")).status_code == 403


async def test_archive_hides_from_catalog_and_blocks_activation():
    t = await _teacher()
    ids = await build_course(t)
    assert (await t.patch(f"/api/courses/{ids['course']}/archive")).status_code == 200
    public = new_client()
    assert ids["course"] not in [c["id"] for c in (await public.get("/api/courses/")).json()]
    assert (await t.patch(f"/api/courses/{ids['course']}/activate")).status_code == 409
    assert (await t.patch(f"/api/courses/{ids['course']}/unarchive")).status_code == 200
    assert (await t.patch(f"/api/courses/{ids['course']}/activate")).status_code == 200


async def test_overview_and_analytics_are_private_to_owner():
    t = await _teacher()
    ids = await build_course(t)
    ov = (await t.get("/api/studio/overview")).json()
    assert [row["course_id"] for row in ov] == [ids["course"]]
    r = await t.get(f"/api/studio/courses/{ids['course']}/analytics")
    assert r.status_code == 200 and r.json()["chapters"] == []

    other = await _teacher("autre")
    assert (await other.get("/api/studio/overview")).json() == []
    assert (await other.get(f"/api/studio/courses/{ids['course']}/analytics")).status_code == 403
    student = new_client()
    await login_with_role(student, "eleve", "student")
    assert (await student.get("/api/studio/overview")).status_code == 403


async def test_bulk_add_and_bank_copy():
    t = await _teacher()
    ids = await build_course(t)
    r = await t.post(
        f"/api/studio/quizzes/{ids['quiz']}/questions/bulk",
        json={"questions": [{"question": "3 x 3 ?", "options": ["6", "9"], "correct_answer": "9"}]},
    )
    assert r.status_code == 201 and r.json()["added"] == 1
    bad = await t.post(
        f"/api/studio/quizzes/{ids['quiz']}/questions/bulk",
        json={"questions": [{"question": "x", "options": ["a", "b"], "correct_answer": "z"}]},
    )
    assert bad.status_code == 422

    found = (await t.get("/api/studio/bank", params={"q": "3 x 3"})).json()
    assert len(found) == 1
    r = await t.post(
        f"/api/studio/quizzes/{ids['quiz']}/questions/from-bank",
        json={"question_ids": [found[0]["id"]]},
    )
    assert r.status_code == 201 and r.json()["added"] == 1

    other = await _teacher("autre")
    assert (await other.get("/api/studio/bank")).json() == []
    r = await other.post(
        f"/api/studio/quizzes/{ids['quiz']}/questions/from-bank",
        json={"question_ids": [found[0]["id"]]},
    )
    assert r.status_code == 403


async def test_ai_generator_disabled_without_key():
    t = await _teacher()
    assert (await t.get("/api/studio/ai/status")).json() == {"enabled": False}
    r = await t.post("/api/studio/ai/exercises", json={"topic": "Limites de suites"})
    assert r.status_code == 503
