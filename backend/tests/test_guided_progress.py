"""Exercices guidés : progression enregistrée, reprise, et résumé pour l'enseignant."""

from app.services.guided_service import get_guide
from tests.helpers import build_course, login_with_role, new_client

PATH = "algebre/complexes-algebrique"


async def test_progress_is_saved_and_read_back():
    student = new_client()
    await login_with_role(student, "eleve", "student")
    total = len(get_guide(PATH)["problems"][0]["steps"])

    r = await student.post(
        "/api/tutorials/guided-progress",
        json={"path": PATH, "problem_id": "ex1", "steps_done": 1, "shown": 0},
    )
    assert r.status_code == 200, r.text
    assert r.json()["completed"] is (total <= 1)

    # Le navigateur ne peut pas annoncer plus d'étapes que l'exercice n'en a
    r = await student.post(
        "/api/tutorials/guided-progress",
        json={"path": PATH, "problem_id": "ex1", "steps_done": 99, "shown": 1},
    )
    assert r.json()["steps_done"] == total and r.json()["completed"] is True

    progress = (await student.get(f"/api/tutorials/guided-progress/{PATH}")).json()
    assert progress["ex1"] == {"steps_done": total, "total_steps": total, "completed": True}


async def test_unknown_exercise_is_ignored_and_unknown_chapter_refused():
    student = new_client()
    await login_with_role(student, "eleve", "student")
    r = await student.post(
        "/api/tutorials/guided-progress",
        json={"path": PATH, "problem_id": "hasard-123", "steps_done": 2},
    )
    assert r.json() == {"tracked": False}
    r = await student.post(
        "/api/tutorials/guided-progress",
        json={"path": "nulle/part", "problem_id": "ex1", "steps_done": 1},
    )
    assert r.status_code == 404


async def test_teacher_sees_guided_work_in_the_class_dashboard():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    room = (
        await teacher.post("/api/classrooms/", json={"name": "TC2", "course_ids": [ids["course"]]})
    ).json()

    student = new_client()
    await login_with_role(student, "eleve", "student")
    assert (
        await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    ).status_code == 200
    await student.post(
        "/api/tutorials/guided-progress",
        json={"path": PATH, "problem_id": "ex1", "steps_done": 99, "shown": 1},
    )
    await student.post(
        "/api/tutorials/guided-progress",
        json={"path": PATH, "problem_id": "ex2", "steps_done": 1, "shown": 0},
    )

    board = (await teacher.get(f"/api/classrooms/{room['id']}/dashboard")).json()
    row = board["students"][0]
    assert row["guided"]["done"] == 1
    assert row["guided"]["shown"] == 1
    assert row["guided"]["started"] == (
        1 if len(get_guide(PATH)["problems"][1]["steps"]) > 1 else 0
    )
