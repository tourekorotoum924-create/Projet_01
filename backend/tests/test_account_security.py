"""Sécurité des comptes : changement d'adresse e-mail, liens de vérification, URL de vidéo."""

import re

from app.core.database import users_collection
from app.services.email_service import OUTBOX, wait_for_emails
from tests.helpers import PASSWORD, build_course, login_with_role, new_client

USER = {"username": "alice", "email": "alice@example.com", "password": PASSWORD}


def _token(mail: dict) -> str:
    match = re.search(r"token=([A-Za-z0-9_\-]+)", mail["text"])
    assert match, mail["text"]
    return match.group(1)


async def _register(client) -> dict:
    assert (await client.post("/api/auth/register", json=USER)).status_code == 201
    r = await client.post("/api/auth/login", json={"email": USER["email"], "password": PASSWORD})
    assert r.status_code == 200, r.text
    await wait_for_emails()
    return r.json()["user"]


async def test_changing_own_email_requires_the_current_password(client):
    user = await _register(client)
    url = f"/api/users/{user['id']}"

    r = await client.put(url, json={"email": "pirate@example.com"})
    assert r.status_code == 400
    r = await client.put(
        url, json={"email": "pirate@example.com", "current_password": "Mauvais!123"}
    )
    assert r.status_code == 400
    assert (await users_collection.find_one({"username": "alice"}))["email"] == USER["email"]

    # Le nom d'utilisateur, lui, se change sans mot de passe
    assert (await client.put(url, json={"username": "alice2"})).status_code == 200


async def test_new_email_must_be_confirmed_and_old_address_is_warned(client):
    user = await _register(client)
    await users_collection.update_one({"email": USER["email"]}, {"$set": {"is_verified": True}})
    OUTBOX.clear()

    r = await client.put(
        f"/api/users/{user['id']}",
        json={"email": "Nouvelle@Example.com", "current_password": PASSWORD},
    )
    assert r.status_code == 200, r.text
    assert r.json()["email"] == "nouvelle@example.com"
    assert r.json()["is_verified"] is False
    await wait_for_emails()
    recipients = sorted(m["to"] for m in OUTBOX)
    assert recipients == ["alice@example.com", "nouvelle@example.com"]
    warning = next(m for m in OUTBOX if m["to"] == "alice@example.com")
    assert "nouvelle@example.com" in warning["text"]

    # La session qui a fait le changement reste ouverte
    assert (await client.get("/api/auth/me")).status_code == 200


async def test_old_verification_link_does_not_confirm_a_new_address(client):
    user = await _register(client)
    old_link_token = _token(OUTBOX[0])  # lien envoyé à l'inscription, pas encore utilisé

    r = await client.put(
        f"/api/users/{user['id']}",
        json={"email": "autre@example.com", "current_password": PASSWORD},
    )
    assert r.status_code == 200
    assert (
        await client.post("/api/auth/verify-email", json={"token": old_link_token})
    ).status_code == 400
    assert (await users_collection.find_one({"email": "autre@example.com"}))["is_verified"] is False

    await wait_for_emails()
    new_token = _token(next(m for m in OUTBOX if m["to"] == "autre@example.com"))
    assert (
        await client.post("/api/auth/verify-email", json={"token": new_token})
    ).status_code == 200


async def test_email_already_taken_is_refused(client):
    user = await _register(client)
    async with new_client() as other:
        await login_with_role(other, "bob", "student")
    r = await client.put(
        f"/api/users/{user['id']}", json={"email": "bob@example.com", "current_password": PASSWORD}
    )
    assert r.status_code == 409


async def test_admin_changes_an_email_without_the_user_password(client):
    user = await _register(client)
    async with new_client() as admin:
        await login_with_role(admin, "chef", "admin")
        r = await admin.put(f"/api/users/{user['id']}", json={"email": "corrigee@example.com"})
        assert r.status_code == 200, r.text
        assert r.json()["is_verified"] is False
    # L'utilisateur est déconnecté de ses sessions : il se reconnecte avec la nouvelle adresse
    assert (await client.get("/api/auth/me")).status_code == 401


async def test_lesson_video_must_be_an_https_address(client):
    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client)
    url = f"/api/lessons/{ids['lesson']}"
    for bad in (
        "javascript:alert(1)",
        "data:video/mp4;base64,AAAA",
        "http://example.com/v.mp4",
        "ftp://x/v.mp4",
    ):
        assert (await client.put(url, json={"video_url": bad})).status_code == 422, bad
    assert (
        await client.put(url, json={"video_url": "https://example.com/v.mp4"})
    ).status_code == 200
