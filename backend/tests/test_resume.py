"""Reprise d'un cours : prochaine leçon à valider, leçons et chapitres terminés."""

from tests.helpers import build_course, login_with_role, new_client


async def test_resume_points_to_the_first_lesson_not_yet_validated():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    module = (await teacher.get(f"/api/modules/course/{ids['course']}/outline")).json()[0]["id"]
    second = (
        await teacher.post(
            "/api/lessons/", json={"module_id": module, "title": "L2", "content": "Suite"}
        )
    ).json()["id"]

    student = new_client()
    await login_with_role(student, "eleve", "student")
    assert (await student.get("/api/progress/resume")).json() == []
    await student.post("/api/enrollments/", json={"course_id": ids["course"]})

    (item,) = (await student.get("/api/progress/resume")).json()
    assert item["next_lesson"]["id"] == ids["lesson"] and item["next_lesson"]["chapter"] == "M1"
    assert (item["lessons_done"], item["lessons_total"]) == (0, 2)
    assert (item["chapters_done"], item["chapters_total"]) == (0, 1)

    await student.post(f"/api/progress/lessons/{ids['lesson']}/complete")
    (item,) = (await student.get("/api/progress/resume")).json()
    assert item["next_lesson"]["id"] == second and item["completed_lesson_ids"] == [ids["lesson"]]

    await student.post(f"/api/progress/lessons/{second}/complete")
    (item,) = (await student.get("/api/progress/resume")).json()
    assert item["next_lesson"] is None and item["chapters_done"] == 1


async def test_resume_requires_login():
    assert (await new_client().get("/api/progress/resume")).status_code == 401
