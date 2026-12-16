"""Limite de lecture par compte sur une vraie leçon (MongoDB et Redis réels, comme test_flow.py)."""

from app.core.config import settings
from tests.helpers import build_course, login_with_role, new_client


async def test_lesson_reads_are_limited_per_student_account(client, monkeypatch):
    monkeypatch.setattr(settings, "CONTENT_READ_LIMIT", 3)
    teacher = client
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)

    async with new_client() as student, new_client() as other:
        await login_with_role(student, "eleve", "student")
        await login_with_role(other, "eleve2", "student")
        for c in (student, other):
            assert (
                await c.post("/api/enrollments/", json={"course_id": ids["course"]})
            ).status_code == 201

        for _ in range(3):
            assert (await student.get(f"/api/lessons/{ids['lesson']}")).status_code == 200
        r = await student.get(f"/api/lessons/{ids['lesson']}")
        assert r.status_code == 429 and "Retry-After" in r.headers

        # Les exercices guidés partagent la même limite
        assert (await student.get("/api/tutorials/guided/algebre/suites")).status_code == 429

        # Un autre élève, même adresse IP : non touché
        assert (await other.get(f"/api/lessons/{ids['lesson']}")).status_code == 200
        assert (await other.get("/api/tutorials/guided/algebre/suites")).status_code == 200

    # Le formateur relit son cours sans limite
    for _ in range(5):
        assert (await teacher.get(f"/api/lessons/{ids['lesson']}")).status_code == 200
