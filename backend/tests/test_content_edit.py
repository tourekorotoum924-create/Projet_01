from tests.helpers import build_course, login_with_role, new_client


async def _setup():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    module = (await teacher.get(f"/api/modules/course/{ids['course']}")).json()[0]
    return teacher, ids, module


async def test_teacher_edits_lesson():
    teacher, ids, _ = await _setup()
    r = await teacher.put(
        f"/api/lessons/{ids['lesson']}",
        json={"title": "  Nouveau titre ", "content": "Soit $x^2$", "duration": 12},
    )
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["title"] == "Nouveau titre"
    assert body["content"] == "Soit $x^2$"
    assert body["duration"] == 12


async def test_lesson_partial_update_keeps_other_fields():
    teacher, ids, _ = await _setup()
    r = await teacher.put(f"/api/lessons/{ids['lesson']}", json={"title": "Seul le titre"})
    assert r.status_code == 200
    assert r.json()["content"] == "Texte"
    assert r.json()["duration"] == 5


async def test_lesson_video_can_be_set_then_removed():
    teacher, ids, _ = await _setup()
    url = "https://example.com/v.mp4"
    r = await teacher.put(f"/api/lessons/{ids['lesson']}", json={"video_url": url})
    assert r.json()["video_url"] == url
    r = await teacher.put(f"/api/lessons/{ids['lesson']}", json={"video_url": None})
    assert r.json()["video_url"] is None


async def test_lesson_rejects_empty_title():
    teacher, ids, _ = await _setup()
    r = await teacher.put(f"/api/lessons/{ids['lesson']}", json={"title": "   "})
    assert r.status_code == 422


async def test_student_and_other_teacher_cannot_edit():
    _teacher, ids, module = await _setup()

    student = new_client()
    await login_with_role(student, "eleve", "student")
    assert (await student.put(f"/api/lessons/{ids['lesson']}", json={"title": "x"})).status_code == 403
    assert (await student.put(f"/api/modules/{module['id']}", json={"title": "x"})).status_code == 403

    other = new_client()
    await login_with_role(other, "autre", "instructor")
    assert (await other.put(f"/api/lessons/{ids['lesson']}", json={"title": "x"})).status_code == 403
    assert (await other.put(f"/api/modules/{module['id']}", json={"title": "x"})).status_code == 403


async def test_teacher_edits_module_but_cannot_move_it():
    teacher, _ids, module = await _setup()
    r = await teacher.put(
        f"/api/modules/{module['id']}",
        json={"title": "Module bis", "description": "nouvelle", "order": 3},
    )
    assert r.status_code == 200, r.text
    assert r.json()["title"] == "Module bis"
    assert r.json()["order"] == 3

    r = await teacher.put(f"/api/modules/{module['id']}", json={"course_id": "0" * 24})
    assert r.status_code == 422
