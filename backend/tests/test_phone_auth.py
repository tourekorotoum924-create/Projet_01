"""Compte par numéro de téléphone : inscription avec code SMS, connexion, mot de passe oublié,
ajout / retrait du numéro, limites anti-abus et envoi par l'API SMS d'Orange (faux serveur)."""

import json
import re

import httpx
import pytest

from app.core.config import settings
from app.core.phone import normaliser_telephone
from app.core.redis import redis_client
from app.services import sms_service
from app.services.sms_service import SMS_OUTBOX
from tests.helpers import PASSWORD, register_and_login

NUMERO = "+22370123456"
AUTRE = "+22366554433"


@pytest.fixture(autouse=True)
def vider_sms():
    SMS_OUTBOX.clear()
    yield
    SMS_OUTBOX.clear()


def dernier_code(telephone: str = NUMERO) -> str:
    messages = [m for m in SMS_OUTBOX if m["to"] == telephone]
    assert messages, f"aucun SMS envoyé à {telephone}"
    return re.search(r"\b(\d{6})\b", messages[-1]["message"]).group(1)


async def inscrire(client, nom="awa", telephone="70 12 34 56"):
    r = await client.post(
        "/api/auth/register", json={"username": nom, "phone": telephone, "password": PASSWORD}
    )
    assert r.status_code == 201, r.text
    return r.json()


def mauvais(code: str) -> str:
    return f"{(int(code) + 1) % 1_000_000:06d}"


# ---------------------------------------------------------------- numéros


@pytest.mark.parametrize(
    ("saisi", "attendu"),
    [
        ("70 12 34 56", NUMERO),
        ("+223 70-12-34-56", NUMERO),
        ("0022370123456", NUMERO),
        ("22370123456", NUMERO),
        ("(76) 00.11.22", "+22376001122"),
    ],
)
def test_phone_numbers_are_normalized(saisi, attendu):
    assert normaliser_telephone(saisi) == attendu


@pytest.mark.parametrize("saisi", ["", "1234", "20 21 22 23", "70 12 34 5", "+33612345678", "abc"])
def test_invalid_phone_numbers_are_rejected(saisi):
    with pytest.raises(ValueError):
        normaliser_telephone(saisi)


# ---------------------------------------------------------------- inscription


async def test_signup_with_phone_then_code_opens_the_session(client):
    corps = await inscrire(client)
    assert corps["phone_verification_required"] is True
    assert corps["phone"] == NUMERO
    code = dernier_code()

    # Avant le code, pas de connexion possible ; le mot de passe correct indique ce qui manque
    r = await client.post("/api/auth/login", json={"phone": NUMERO, "password": PASSWORD})
    assert r.status_code == 403 and r.json()["detail"] == "Phone not verified"
    r = await client.post("/api/auth/login", json={"phone": NUMERO, "password": "Mauvais!1"})
    assert r.status_code == 401

    assert (
        await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": mauvais(code)})
    ).status_code == 400
    r = await client.post("/api/auth/phone/verify", json={"phone": "70123456", "code": code})
    assert r.status_code == 200, r.text
    assert r.json()["user"]["phone"] == NUMERO
    assert r.json()["user"]["email"] is None

    session = (await client.get("/api/auth/session")).json()["user"]
    assert session["username"] == "awa" and session["phone"] == NUMERO

    # Le code ne sert qu'une fois
    assert (
        await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": code})
    ).status_code == 400

    await client.post("/api/auth/logout")
    r = await client.post(
        "/api/auth/login", json={"phone": "+223 70 12 34 56", "password": PASSWORD}
    )
    assert r.status_code == 200, r.text


async def test_several_accounts_without_email_can_coexist(client):
    await inscrire(client, "awa", NUMERO)
    await inscrire(client, "moussa", AUTRE)
    await register_and_login(client)  # et un compte par e-mail
    for numero in (NUMERO, AUTRE):
        r = await client.post(
            "/api/auth/phone/verify", json={"phone": numero, "code": dernier_code(numero)}
        )
        assert r.status_code == 200, r.text


async def test_register_needs_email_or_phone(client):
    r = await client.post("/api/auth/register", json={"username": "x" * 5, "password": PASSWORD})
    assert r.status_code == 422


async def test_verified_phone_cannot_be_reused(client):
    await inscrire(client)
    await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": dernier_code()})
    r = await client.post(
        "/api/auth/register", json={"username": "copie", "phone": NUMERO, "password": PASSWORD}
    )
    assert r.status_code == 409


async def test_code_is_destroyed_after_five_wrong_attempts(client):
    await inscrire(client)
    code = dernier_code()
    for _ in range(5):
        r = await client.post(
            "/api/auth/phone/verify", json={"phone": NUMERO, "code": mauvais(code)}
        )
        assert r.status_code == 400
    r = await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": code})
    assert r.status_code == 400


async def test_sms_are_limited_per_number(client):
    await inscrire(client)
    # Un code vient de partir : il faut attendre une minute
    r = await client.post("/api/auth/phone/resend-signup", json={"phone": NUMERO})
    assert r.status_code == 429
    assert len(SMS_OUTBOX) == 1


async def test_global_daily_sms_limit_protects_the_credit(client, monkeypatch):
    monkeypatch.setattr(settings, "SMS_DAILY_LIMIT", 1)
    await inscrire(client, "awa", NUMERO)
    r = await client.post(
        "/api/auth/register", json={"username": "moussa", "phone": AUTRE, "password": PASSWORD}
    )
    assert r.status_code == 503
    assert len(SMS_OUTBOX) == 1


async def test_login_by_phone_is_locked_after_repeated_failures(client):
    await inscrire(client)
    await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": dernier_code()})
    await client.post("/api/auth/logout")
    for _ in range(5):
        r = await client.post("/api/auth/login", json={"phone": NUMERO, "password": "Mauvais!1"})
        assert r.status_code == 401
    r = await client.post("/api/auth/login", json={"phone": NUMERO, "password": PASSWORD})
    assert r.status_code == 429


# ---------------------------------------------------------------- mot de passe oublié


async def test_forgot_password_by_sms(client):
    await inscrire(client)
    await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": dernier_code()})
    SMS_OUTBOX.clear()
    await redis_client.delete(
        f"sms:attente:{NUMERO}"
    )  # la minute d'attente après l'inscription est passée

    # Numéro inconnu : même réponse, aucun SMS
    r = await client.post("/api/auth/phone/forgot", json={"phone": AUTRE})
    assert r.status_code == 200 and SMS_OUTBOX == []

    r = await client.post("/api/auth/phone/forgot", json={"phone": NUMERO})
    assert r.status_code == 200
    code = dernier_code()
    nouveau = "N0uveau!Pass"
    r = await client.post(
        "/api/auth/phone/reset", json={"phone": NUMERO, "code": code, "password": nouveau}
    )
    assert r.status_code == 200, r.text

    # Toutes les sessions sont fermées ; l'ancien mot de passe ne marche plus
    assert (await client.get("/api/auth/me")).status_code == 401
    assert (
        await client.post("/api/auth/login", json={"phone": NUMERO, "password": PASSWORD})
    ).status_code == 401
    assert (
        await client.post("/api/auth/login", json={"phone": NUMERO, "password": nouveau})
    ).status_code == 200
    # Code déjà utilisé
    r = await client.post(
        "/api/auth/phone/reset", json={"phone": NUMERO, "code": code, "password": "Encore!123"}
    )
    assert r.status_code == 400


# ---------------------------------------------------------------- numéro d'un compte existant


async def test_email_account_adds_then_removes_a_phone(client):
    await register_and_login(client)
    r = await client.post("/api/auth/phone", json={"phone": NUMERO, "password": "Mauvais!1"})
    assert r.status_code == 400
    r = await client.post("/api/auth/phone", json={"phone": NUMERO, "password": PASSWORD})
    assert r.status_code == 200 and r.json()["phone"] == NUMERO
    assert (await client.get("/api/auth/session")).json()["user"]["phone_pending"] == NUMERO
    code = dernier_code()

    # Ce code ne permet pas d'ouvrir une session sans mot de passe
    r = await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": code})
    assert r.status_code == 400

    # Les codes sont séparés par usage : l'essai ci-dessus n'a pas consommé celui-ci
    r = await client.post("/api/auth/phone/confirm", json={"code": code})
    assert r.status_code == 200, r.text
    user = (await client.get("/api/auth/session")).json()["user"]
    assert user["phone"] == NUMERO and user["phone_pending"] is None

    await client.post("/api/auth/logout")
    assert (
        await client.post("/api/auth/login", json={"phone": NUMERO, "password": PASSWORD})
    ).status_code == 200

    r = await client.post("/api/auth/phone/remove", json={"password": PASSWORD})
    assert r.status_code == 200
    assert (await client.get("/api/auth/session")).json()["user"]["phone"] is None


async def test_phone_only_account_cannot_remove_its_phone(client):
    await inscrire(client)
    await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": dernier_code()})
    r = await client.post("/api/auth/phone/remove", json={"password": PASSWORD})
    assert r.status_code == 400


async def test_phone_of_another_account_cannot_be_added(client):
    await inscrire(client)
    await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": dernier_code()})
    await client.post("/api/auth/logout")
    await register_and_login(client)
    r = await client.post("/api/auth/phone", json={"phone": NUMERO, "password": PASSWORD})
    assert r.status_code == 409


async def test_phone_only_account_can_use_the_platform(client):
    await inscrire(client)
    await client.post("/api/auth/phone/verify", json={"phone": NUMERO, "code": dernier_code()})
    assert (await client.get("/api/auth/me")).status_code == 200
    assert (await client.post("/api/auth/resend-verification")).status_code == 400  # pas d'e-mail
    assert (await client.get("/api/courses/")).status_code == 200


# ---------------------------------------------------------------- API SMS d'Orange


@pytest.fixture
def orange(monkeypatch):
    monkeypatch.setattr(settings, "SMS_PROVIDER", "orange")
    monkeypatch.setattr(settings, "ORANGE_SMS_CLIENT_ID", "id-test")
    monkeypatch.setattr(settings, "ORANGE_SMS_CLIENT_SECRET", "secret-test")
    sms_service.oublier_jeton()
    etat = {"requetes": [], "envois": [httpx.Response(201, json={"outboundSMSMessageRequest": {}})]}

    def repondre(request: httpx.Request) -> httpx.Response:
        etat["requetes"].append(request)
        if request.url.path == "/oauth/v3/token":
            return httpx.Response(
                200, json={"access_token": f"jeton{len(etat['requetes'])}", "expires_in": 3600}
            )
        return etat["envois"].pop(0) if len(etat["envois"]) > 1 else etat["envois"][0]

    monkeypatch.setattr(sms_service, "_http_transport", httpx.MockTransport(repondre))
    yield etat
    sms_service.oublier_jeton()


async def test_orange_requests(orange):
    await sms_service._send_orange(NUMERO, "Bonjour")
    jeton, envoi = orange["requetes"]
    assert jeton.headers["authorization"] == "Basic aWQtdGVzdDpzZWNyZXQtdGVzdA=="
    assert jeton.content == b"grant_type=client_credentials"
    assert (
        str(envoi.url)
        == "https://api.orange.com/smsmessaging/v1/outbound/tel%3A%2B2230000/requests"
    )
    assert envoi.headers["authorization"] == "Bearer jeton1"
    assert json.loads(envoi.content) == {
        "outboundSMSMessageRequest": {
            "address": "tel:+22370123456",
            "senderAddress": "tel:+2230000",
            "outboundSMSTextMessage": {"message": "Bonjour"},
        }
    }
    # Le jeton est gardé : un second SMS ne redemande pas de jeton
    await sms_service._send_orange(NUMERO, "Encore")
    assert [r.url.path for r in orange["requetes"]].count("/oauth/v3/token") == 1


async def test_orange_expired_token_is_renewed_once(orange):
    orange["envois"] = [httpx.Response(401, json={"code": 42}), httpx.Response(201, json={})]
    await sms_service._send_orange(NUMERO, "Bonjour")
    assert [r.url.path for r in orange["requetes"]].count("/oauth/v3/token") == 2


async def test_orange_refusal_is_reported_without_raising(orange, monkeypatch):
    orange["envois"] = [httpx.Response(400, json={"requestError": {"messageId": "SVC0002"}})]
    monkeypatch.setattr(settings, "ENVIRONMENT", "development")
    assert await sms_service.send_sms(NUMERO, "Bonjour") is False


# ---------------------------------------------------------------- ménage


async def test_unconfirmed_phone_signups_are_purged_after_48_hours(client):
    from datetime import UTC, datetime, timedelta

    from app.core.database import users_collection

    await inscrire(client, "awa", NUMERO)  # jamais confirmée
    ancien = datetime.now(UTC) - timedelta(hours=49)
    await users_collection.update_one({"username": "awa"}, {"$set": {"created_at": ancien}})
    # Compte avec e-mail ET numéro non confirmé : seul le numéro en attente disparaît
    await client.post(
        "/api/auth/register",
        json={
            "username": "binta",
            "email": "binta@example.com",
            "phone": AUTRE,
            "password": PASSWORD,
        },
    )
    await users_collection.update_one({"username": "binta"}, {"$set": {"created_at": ancien}})

    # Une nouvelle inscription déclenche le ménage : le nom « awa » est de nouveau libre
    await redis_client.delete(f"sms:attente:{NUMERO}")
    r = await client.post(
        "/api/auth/register", json={"username": "awa", "phone": NUMERO, "password": PASSWORD}
    )
    assert r.status_code == 201, r.text
    binta = await users_collection.find_one({"username": "binta"})
    assert binta and "phone_pending" not in binta and binta["email"] == "binta@example.com"
