"""Envoi par l'API Brevo : format de la requête, nouvel essai, refus, secours SMTP, choix du fournisseur.
Aucun appel réseau : un faux serveur HTTP (httpx.MockTransport) répond à la place de Brevo."""

import json
import logging

import httpx
import pytest

from app.core.config import settings
from app.services import email_service

CLE = "xkeysib-cle-de-test-123"


@pytest.fixture
def brevo(monkeypatch):
    """Configure Brevo et renvoie la liste des requêtes reçues ; `reponses` règle les réponses successives."""
    monkeypatch.setattr(settings, "EMAIL_PROVIDER", "auto")
    monkeypatch.setattr(settings, "BREVO_API_KEY", CLE)
    monkeypatch.setattr(settings, "SMTP_HOST", None)
    monkeypatch.setattr(settings, "SMTP_FROM", "Sira Mathlab <no-reply@sira-mathlab.test>")
    monkeypatch.setattr(email_service, "_PAUSE_AVANT_NOUVEL_ESSAI", 0)

    etat = {"requetes": [], "reponses": [httpx.Response(201, json={"messageId": "<1@relay>"})]}

    def repondre(request: httpx.Request) -> httpx.Response:
        etat["requetes"].append(request)
        reponse = etat["reponses"].pop(0) if len(etat["reponses"]) > 1 else etat["reponses"][0]
        if isinstance(reponse, Exception):
            raise reponse
        return reponse

    monkeypatch.setattr(email_service, "_http_transport", httpx.MockTransport(repondre))
    return etat


async def test_sends_the_expected_request(brevo):
    ok = await email_service._deliver("eleve@example.com", "Objet", "Bonjour", "<p>Bonjour</p>")
    assert ok is True

    (requete,) = brevo["requetes"]
    assert str(requete.url) == "https://api.brevo.com/v3/smtp/email"
    assert requete.method == "POST"
    assert requete.headers["api-key"] == CLE
    corps = json.loads(requete.content)
    assert corps == {
        "sender": {"name": "Sira Mathlab", "email": "no-reply@sira-mathlab.test"},
        "to": [{"email": "eleve@example.com"}],
        "subject": "Objet",
        "htmlContent": "<p>Bonjour</p>",
        "textContent": "Bonjour",
    }


async def test_text_only_email_gets_an_escaped_html_body(brevo):
    await email_service._deliver("eleve@example.com", "Objet", "a < b & c")
    corps = json.loads(brevo["requetes"][0].content)
    assert "a &lt; b &amp; c" in corps["htmlContent"]


async def test_retries_once_after_a_temporary_failure(brevo):
    brevo["reponses"] = [httpx.Response(503), httpx.Response(201, json={"messageId": "x"})]
    assert await email_service._deliver("eleve@example.com", "Objet", "Texte") is True
    assert len(brevo["requetes"]) == 2


async def test_retries_after_a_network_error(brevo):
    brevo["reponses"] = [
        httpx.ConnectError("hors ligne"),
        httpx.Response(201, json={"messageId": "x"}),
    ]
    assert await email_service._deliver("eleve@example.com", "Objet", "Texte") is True
    assert len(brevo["requetes"]) == 2


async def test_rejected_request_is_not_retried_and_key_is_never_logged(brevo, caplog):
    brevo["reponses"] = [
        httpx.Response(401, json={"code": "unauthorized", "message": "Key not found"})
    ]
    with caplog.at_level(logging.INFO):
        assert await email_service._deliver("eleve@example.com", "Objet", "Texte") is False
    assert len(brevo["requetes"]) == 1
    assert "HTTP 401" in caplog.text and "Key not found" in caplog.text
    assert CLE not in caplog.text


async def test_gives_up_after_two_network_errors(brevo):
    brevo["reponses"] = [httpx.ConnectError("hors ligne")]
    assert await email_service._deliver("eleve@example.com", "Objet", "Texte") is False
    assert len(brevo["requetes"]) == 2


async def test_falls_back_to_smtp_when_brevo_fails(brevo, monkeypatch):
    brevo["reponses"] = [httpx.Response(500)]
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.exemple.test")
    envoyes = []
    monkeypatch.setattr(email_service, "_send_sync", lambda message: envoyes.append(message))

    assert await email_service._deliver("eleve@example.com", "Objet", "Texte") is True
    assert len(brevo["requetes"]) == 2
    assert envoyes[0]["To"] == "eleve@example.com"


@pytest.mark.parametrize(
    ("choix", "cle", "hote", "attendu"),
    [
        ("auto", CLE, "smtp.exemple.test", "brevo"),
        ("auto", None, "smtp.exemple.test", "smtp"),
        ("auto", None, None, "log"),
        ("smtp", CLE, "smtp.exemple.test", "smtp"),
        ("brevo", None, "smtp.exemple.test", "log"),
        ("log", CLE, "smtp.exemple.test", "log"),
    ],
)
async def test_provider_selection(monkeypatch, choix, cle, hote, attendu):
    monkeypatch.setattr(settings, "EMAIL_PROVIDER", choix)
    monkeypatch.setattr(settings, "BREVO_API_KEY", cle)
    monkeypatch.setattr(settings, "SMTP_HOST", hote)
    assert email_service.fournisseur() == attendu


async def test_without_provider_nothing_is_sent(monkeypatch):
    monkeypatch.setattr(settings, "EMAIL_PROVIDER", "auto")
    monkeypatch.setattr(settings, "BREVO_API_KEY", None)
    monkeypatch.setattr(settings, "SMTP_HOST", None)
    assert await email_service._deliver("eleve@example.com", "Objet", "Texte") is False


def test_production_refuses_brevo_without_key():
    from app.core.config import Settings

    with pytest.raises(ValueError, match="BREVO_API_KEY"):
        Settings(
            ENVIRONMENT="production",
            MONGO_URI="mongodb://x",
            DATABASE_NAME="db",
            JWT_SECRET_KEY="k" * 64,
            REDIS_PASSWORD="r" * 16,
            ALLOWED_HOSTS=["sira-mathlab.test"],
            PUBLIC_URL="https://sira-mathlab.test",
            COOKIE_SECURE=True,
            EMAIL_PROVIDER="brevo",
            BREVO_API_KEY=None,
            _env_file=None,
        )
