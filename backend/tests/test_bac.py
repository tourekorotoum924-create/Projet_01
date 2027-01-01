"""Banque de sujets de bac : accès payant, contenu protégé, mode examen et notes."""

from datetime import timedelta

from app.core.database import (
    bac_exams_collection,
    courses_collection,
    enrollments_collection,
    users_collection,
)
from app.services.bac_service import PRODUCT, get_subject, question_points
from app.services.common import now
from tests.helpers import build_course, login_with_role, new_client

SUBJECT = "bac-001"


async def _bank(teacher, price: float = 5000) -> str:
    ids = await build_course(teacher, price=price)
    await courses_collection.update_one(
        {"title": "Algèbre", "price": price}, {"$set": {"product": PRODUCT}}
    )
    return ids["course"]


async def _student(name: str = "eleve"):
    c = new_client()
    await login_with_role(c, name, "student")
    user = await users_collection.find_one({"email": f"{name}@example.com"})
    return c, str(user["_id"])


def _list(scores: dict) -> list[dict]:
    return [{"question": k, "points": v} for k, v in scores.items()]


async def _enroll(user_id: str, course_id: str, **extra) -> None:
    await enrollments_collection.insert_one(
        {"user_id": user_id, "course_id": course_id, "enrolled_at": now(), "progress": 0, **extra}
    )


async def test_the_list_is_visible_but_the_subjects_are_sold():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    student, _ = await _student()

    # Pas encore de banque en vente : la liste se lit, les sujets non
    r = await student.get("/api/bac/subjects")
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["access"] is False and body["course_id"] is None
    first = next(s for s in body["subjects"] if s["id"] == SUBJECT)
    assert sum(p["points"] for p in first["parts"]) == 20
    assert "questions" not in first["parts"][0] and "intro" not in first["parts"][0]
    assert first["notions"] and first["result"] is None
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}")).status_code == 402

    course_id = await _bank(teacher)
    body = (await student.get("/api/bac/subjects")).json()
    assert body["course_id"] == course_id and body["price"] == 5000 and body["access"] is False

    # Le formateur relit les sujets sans acheter
    r = await teacher.get(f"/api/bac/subjects/{SUBJECT}")
    assert r.status_code == 200 and r.json()["parts"][0]["questions"]

    assert (await student.get("/api/bac/subjects/bac-999")).status_code == 404


async def test_an_enrolled_student_reads_and_sits_the_exam():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    course_id = await _bank(teacher)
    student, user_id = await _student()
    await _enroll(user_id, course_id)

    assert (await student.get("/api/bac/subjects")).json()["access"] is True
    r = await student.get(f"/api/bac/subjects/{SUBJECT}")
    assert r.status_code == 200
    assert r.json()["parts"][0]["questions"][0]["solution"]

    started = (await student.post(f"/api/bac/subjects/{SUBJECT}/exam")).json()
    assert started["finished_at"] is None and started["deadline"] > started["started_at"]
    # Reprise : la même copie, le chronomètre continue
    again = (await student.post(f"/api/bac/subjects/{SUBJECT}/exam")).json()
    assert again["id"] == started["id"] and again["started_at"] == started["started_at"]
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}/exam")).json()["exam"]["id"] == started[
        "id"
    ]

    barem = question_points(get_subject(SUBJECT))
    key = next(iter(barem))
    too_much = {key: barem[key] + 1}
    r = await student.post(
        f"/api/bac/subjects/{SUBJECT}/exam/finish", json={"scores": _list(too_much)}
    )
    assert r.status_code == 422
    r = await student.post(
        f"/api/bac/subjects/{SUBJECT}/exam/finish",
        json={"scores": [{"question": "9.9", "points": 1}]},
    )
    assert r.status_code == 422

    full = {k: v for k, v in barem.items()}
    full[key] = 0  # une question ratée
    r = await student.post(f"/api/bac/subjects/{SUBJECT}/exam/finish", json={"scores": _list(full)})
    assert r.status_code == 200, r.text
    assert r.json()["total"] == 20 - barem[key] and r.json()["late"] is False

    row = next(
        s for s in (await student.get("/api/bac/subjects")).json()["subjects"] if s["id"] == SUBJECT
    )
    assert row["result"] == {"best": 20 - barem[key], "attempts": 1}

    # Une seconde copie, abandonnée : rien n'est noté
    await student.post(f"/api/bac/subjects/{SUBJECT}/exam")
    assert (await student.delete(f"/api/bac/subjects/{SUBJECT}/exam")).status_code == 204
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}/exam")).json()["exam"] is None
    r = await student.post(f"/api/bac/subjects/{SUBJECT}/exam/finish", json={"scores": []})
    assert r.status_code == 409


async def test_an_expired_subscription_closes_the_bank():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    course_id = await _bank(teacher)
    student, user_id = await _student()
    await _enroll(user_id, course_id, via_subscription=True)  # aucun abonnement actif
    assert (await student.get("/api/bac/subjects")).json()["access"] is False
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}")).status_code == 402
    assert (await student.post(f"/api/bac/subjects/{SUBJECT}/exam")).status_code == 402


async def test_the_course_page_says_it_is_the_bank():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    course_id = await _bank(teacher)
    r = await new_client().get(f"/api/courses/{course_id}")
    assert r.status_code == 200 and r.json()["product"] == PRODUCT


async def test_time_spent_grading_does_not_make_the_copy_late():
    """L'heure de fin est celle où l'élève rend sa copie, pas celle où il enregistre sa note."""
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    course_id = await _bank(teacher)
    student, user_id = await _student()
    await _enroll(user_id, course_id)
    url = f"/api/bac/subjects/{SUBJECT}/exam"
    duration = timedelta(minutes=get_subject(SUBJECT)["durationMin"])
    assert (await student.post(f"{url}/end")).status_code == 409  # aucun examen en cours

    async def sit(ended_after: timedelta) -> dict:
        """Copie commencée, rendue au bout de `ended_after`, notée une heure après la fin du temps."""
        await student.post(url)
        ended = (await student.post(f"{url}/end")).json()
        assert ended["ended_at"] and ended["finished_at"] is None
        # Un second clic ne déplace pas l'heure de fin ; un rechargement retrouve la correction
        assert (await student.post(f"{url}/end")).json()["ended_at"] == ended["ended_at"]
        assert (await student.get(url)).json()["exam"]["ended_at"] == ended["ended_at"]
        start = now() - duration - timedelta(hours=1)
        await bac_exams_collection.update_one(
            {"user_id": user_id, "finished_at": None},
            {"$set": {"started_at": start, "ended_at": start + ended_after}},
        )
        r = await student.post(f"{url}/finish", json={"scores": []})
        assert r.status_code == 200, r.text
        return r.json()

    assert (await sit(duration - timedelta(minutes=2)))["late"] is False
    assert (await sit(duration + timedelta(minutes=30)))["late"] is True
