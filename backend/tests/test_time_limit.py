from datetime import timedelta

from bson import ObjectId

from app.core.database import quiz_attempts_collection
from app.services.common import now
from tests.helpers import build_course, login_with_role, new_client, submit


async def _setup(client, time_limit):
    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client, time_limit=time_limit)
    student = new_client()
    await student.__aenter__()
    await login_with_role(student, "eleve", "student")
    r = await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    return ids, student, r.json()["id"]


async def _start(student, ids, enrollment_id):
    return await student.post(
        f"/api/attempts/{ids['quiz']}/start", params={"enrollment_id": enrollment_id}
    )


async def test_timed_quiz_cannot_be_submitted_without_starting(client):
    ids, student, enrollment_id = await _setup(client, time_limit=10)
    try:
        r = await submit(student, ids, enrollment_id, "4")
        assert r.status_code == 409
        assert "Start the quiz first" in r.json()["detail"]
    finally:
        await student.__aexit__(None, None, None)


async def test_start_returns_a_server_side_deadline(client):
    ids, student, enrollment_id = await _setup(client, time_limit=10)
    try:
        r = await _start(student, ids, enrollment_id)
        assert r.status_code == 200, r.text
        body = r.json()
        assert body["time_limit"] == 10
        assert body["deadline"] is not None and body["server_time"] is not None
    finally:
        await student.__aexit__(None, None, None)


async def test_start_is_idempotent_reload_does_not_reset_the_clock(client):
    ids, student, enrollment_id = await _setup(client, time_limit=10)
    try:
        first = (await _start(student, ids, enrollment_id)).json()
        second = (await _start(student, ids, enrollment_id)).json()
        assert second["attempt_id"] == first["attempt_id"]
        assert second["deadline"] == first["deadline"]
    finally:
        await student.__aexit__(None, None, None)


async def test_submit_in_time_is_graded(client):
    ids, student, enrollment_id = await _setup(client, time_limit=10)
    try:
        await _start(student, ids, enrollment_id)
        r = await submit(student, ids, enrollment_id, "4")
        assert r.status_code == 200 and r.json()["passed"] is True
        # La tentative reste unique (pas de doublon créé à la remise)
        assert await quiz_attempts_collection.count_documents({"quiz_id": ids["quiz"]}) == 1
    finally:
        await student.__aexit__(None, None, None)


async def test_late_submission_is_rejected_and_the_attempt_is_consumed(client):
    ids, student, enrollment_id = await _setup(client, time_limit=10)
    try:
        started = (await _start(student, ids, enrollment_id)).json()
        # On simule 1 heure d'attente : l'heure limite est dépassée
        await quiz_attempts_collection.update_one(
            {"_id": ObjectId(started["attempt_id"])},
            {"$set": {"deadline": now() - timedelta(hours=1)}},
        )

        r = await submit(student, ids, enrollment_id, "4")
        assert r.status_code == 409 and "Time limit exceeded" in r.json()["detail"]

        doc = await quiz_attempts_collection.find_one({"_id": ObjectId(started["attempt_id"])})
        assert doc["status"] == "expired"

        # Une nouvelle tentative est possible, mais la précédente est comptée (3 au maximum)
        again = (await _start(student, ids, enrollment_id)).json()
        assert again["attempt_id"] != started["attempt_id"]
    finally:
        await student.__aexit__(None, None, None)


async def test_quiz_without_time_limit_still_works_without_start(client):
    ids, student, enrollment_id = await _setup(client, time_limit=None)
    try:
        r = await submit(student, ids, enrollment_id, "4")
        assert r.status_code == 200 and r.json()["passed"] is True
    finally:
        await student.__aexit__(None, None, None)
