"""Validation automatique des leçons : exercices guidés terminés, ou lecture (côté site)."""

from tests.helpers import build_course, login_with_role, new_client

PATH = "arithmetique/pgcd-ppcm"
CONTENT = f"Exercice 2\n\nTutoriel : {PATH}?ex=ex2\n\nDéfi\n\nTutoriel : {PATH}?ex=bronze\n\nTutoriel : pgcd/bezout\n"


async def _setup():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    module = (await teacher.get(f"/api/modules/course/{ids['course']}/outline")).json()[0]["id"]
    r = await teacher.post(
        "/api/lessons/",
        json={"module_id": module, "title": "Exercices", "content": CONTENT, "duration": 10},
    )
    assert r.status_code == 201, r.text
    student = new_client()
    await login_with_role(student, "eleve", "student")
    assert (
        await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    ).status_code == 201
    return student, ids, r.json()["id"]


async def _finish(student, problem_id: str) -> dict:
    r = await student.post(
        "/api/tutorials/guided-progress",
        json={"path": PATH, "problem_id": problem_id, "steps_done": 99, "shown": 0},
    )
    assert r.status_code == 200, r.text
    return r.json()


async def test_exercise_lesson_is_validated_by_its_last_guided_exercise():
    student, _, lesson = await _setup()
    st = (await student.get(f"/api/progress/lessons/{lesson}/status")).json()
    # Le lien vers un tutoriel sans suivi (pgcd/bezout) ne compte pas
    assert st["mode"] == "exercises" and st["completed"] is False
    assert [(e["problem_id"], e["completed"]) for e in st["exercises"]] == [
        ("ex2", False),
        ("bronze", False),
    ]
    assert st["exercises"][1]["label"] == "Défi Bronze"

    # Le bouton ne suffit plus : le serveur refuse tant que les exercices ne sont pas faits
    r = await student.post(f"/api/progress/lessons/{lesson}/complete")
    assert r.status_code == 409 and "0 sur 2" in r.json()["detail"]

    assert (await _finish(student, "ex2"))["lessons_completed"] == []
    assert (await _finish(student, "bronze"))["lessons_completed"] == [lesson]
    st = (await student.get(f"/api/progress/lessons/{lesson}/status")).json()
    assert st["completed"] is True and all(e["completed"] for e in st["exercises"])


async def test_exercises_done_before_are_counted_when_the_lesson_opens():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    student = new_client()
    await login_with_role(student, "eleve", "student")
    # Exercices faits avant l'inscription : aucune leçon n'est encore validée
    await _finish(student, "ex2")
    await _finish(student, "bronze")
    module = (await teacher.get(f"/api/modules/course/{ids['course']}/outline")).json()[0]["id"]
    lesson = (
        await teacher.post(
            "/api/lessons/", json={"module_id": module, "title": "Ex", "content": CONTENT}
        )
    ).json()["id"]
    await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    st = (await student.get(f"/api/progress/lessons/{lesson}/status")).json()
    assert st["completed"] is True and st["progress"] is not None


async def test_reading_lesson_is_left_to_the_site():
    student, ids, _ = await _setup()
    st = (await student.get(f"/api/progress/lessons/{ids['lesson']}/status")).json()
    assert st["mode"] == "reading" and st["exercises"] == [] and st["completed"] is False
    assert 15 <= st["reading_seconds"] <= 90
    r = await student.post(f"/api/progress/lessons/{ids['lesson']}/complete")
    assert r.status_code == 200 and r.json()["completed_lessons"] == 1
    st = (await student.get(f"/api/progress/lessons/{ids['lesson']}/status")).json()
    assert st["completed"] is True


async def test_status_requires_enrollment():
    _, _ids, lesson = await _setup()
    other = new_client()
    await login_with_role(other, "autre", "student")
    assert (await other.get(f"/api/progress/lessons/{lesson}/status")).status_code == 403
