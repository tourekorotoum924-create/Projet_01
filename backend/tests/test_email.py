import re

from app.core.database import users_collection
from app.services.email_service import OUTBOX, wait_for_emails
from tests.helpers import PASSWORD, new_client

USER = {"username": "alice", "email": "alice@example.com", "password": PASSWORD}


def _token(mail: dict) -> str:
    match = re.search(r"token=([A-Za-z0-9_\-]+)", mail["text"])
    assert match, mail["text"]
    return match.group(1)


async def test_registration_sends_a_verification_email(client):
    await client.post("/api/auth/register", json=USER)
    await wait_for_emails()
    assert len(OUTBOX) == 1
    assert OUTBOX[0]["to"] == USER["email"]
    assert "verify-email?token=" in OUTBOX[0]["text"]


async def test_email_verification_flow_and_single_use(client):
    await client.post("/api/auth/register", json=USER)
    await wait_for_emails()
    token = _token(OUTBOX[0])

    r = await client.post("/api/auth/verify-email", json={"token": token})
    assert r.status_code == 200
    assert (await users_collection.find_one({"email": USER["email"]}))["is_verified"] is True

    # Le lien ne sert qu'une fois
    assert (await client.post("/api/auth/verify-email", json={"token": token})).status_code == 400


async def test_invalid_verification_token_is_rejected(client):
    r = await client.post("/api/auth/verify-email", json={"token": "x" * 43})
    assert r.status_code == 400


async def test_forgot_password_does_not_reveal_unknown_addresses(client):
    r = await client.post("/api/auth/forgot-password", json={"email": "personne@example.com"})
    await wait_for_emails()
    assert r.status_code == 200
    assert OUTBOX == []  # aucune adresse inconnue ne reçoit rien

    await client.post("/api/auth/register", json=USER)
    OUTBOX.clear()
    known = await client.post("/api/auth/forgot-password", json={"email": USER["email"]})
    assert known.status_code == 200
    assert known.json() == r.json()  # même réponse, connue ou pas


async def test_password_reset_flow(client):
    await client.post("/api/auth/register", json=USER)
    await client.post("/api/auth/login", json={"email": USER["email"], "password": PASSWORD})
    OUTBOX.clear()

    await client.post("/api/auth/forgot-password", json={"email": USER["email"]})
    await wait_for_emails()
    assert len(OUTBOX) == 1 and "reset-password?token=" in OUTBOX[0]["text"]
    token = _token(OUTBOX[0])

    new_password = "N3w!Passw0rd"
    r = await client.post("/api/auth/reset-password", json={"token": token, "password": new_password})
    assert r.status_code == 200

    # La session ouverte avant est fermée, l'ancien mot de passe ne marche plus, le nouveau si
    assert (await client.get("/api/auth/me")).status_code == 401
    async with new_client() as other:
        old = await other.post("/api/auth/login", json={"email": USER["email"], "password": PASSWORD})
        assert old.status_code == 401
        new = await other.post("/api/auth/login", json={"email": USER["email"], "password": new_password})
        assert new.status_code == 200

    # Lien à usage unique, et recevoir l'e-mail vaut vérification de l'adresse
    again = await client.post("/api/auth/reset-password", json={"token": token, "password": new_password})
    assert again.status_code == 400
    assert (await users_collection.find_one({"email": USER["email"]}))["is_verified"] is True


async def test_reset_enforces_password_strength(client):
    await client.post("/api/auth/register", json=USER)
    OUTBOX.clear()
    await client.post("/api/auth/forgot-password", json={"email": USER["email"]})
    await wait_for_emails()
    r = await client.post("/api/auth/reset-password", json={"token": _token(OUTBOX[0]), "password": "faible"})
    assert r.status_code == 422


async def test_resend_verification_requires_login_and_skips_verified(client):
    assert (await client.post("/api/auth/resend-verification")).status_code == 401

    await client.post("/api/auth/register", json=USER)
    await client.post("/api/auth/login", json={"email": USER["email"], "password": PASSWORD})
    OUTBOX.clear()
    r = await client.post("/api/auth/resend-verification")
    await wait_for_emails()
    assert r.status_code == 200 and len(OUTBOX) == 1

    await users_collection.update_one({"email": USER["email"]}, {"$set": {"is_verified": True}})
    OUTBOX.clear()
    await client.post("/api/auth/resend-verification")
    await wait_for_emails()
    assert OUTBOX == []


async def test_certificate_email_is_sent_on_completion(client):
    from tests.helpers import build_course, login_with_role

    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client)
    async with new_client() as student:
        await login_with_role(student, "eleve", "student")
        enrollment_id = (await student.post("/api/enrollments/", json={"course_id": ids["course"]})).json()["id"]
        await student.post(f"/api/progress/lessons/{ids['lesson']}/complete")
        OUTBOX.clear()
        await student.post(
            f"/api/attempts/{ids['quiz']}/submit",
            params={"enrollment_id": enrollment_id},
            json={"answers": [{"question_id": ids["question"], "selected_answer": "4"}]},
        )
        await wait_for_emails()
    assert any("attestation" in m["subject"] for m in OUTBOX)
