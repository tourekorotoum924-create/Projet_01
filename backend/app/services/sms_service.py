"""
Envoi de SMS : API SMS d'Orange (Mali) ou journal.

- Fournisseur choisi par SMS_PROVIDER ("auto" : Orange si ORANGE_SMS_CLIENT_ID est défini).
- Orange : jeton OAuth (client_credentials, valable 1 h, gardé en mémoire), puis envoi.
  Un jeton refusé (401) est renouvelé une fois.
- Aucun fournisseur : en développement le SMS (code compris) est affiché dans les logs ;
  en production seul un avertissement est journalisé.
- ENVIRONMENT=test : les SMS vont dans SMS_OUTBOX (lu par les tests).
"""

import asyncio
import base64
import logging
import time
from urllib.parse import quote

import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)

SMS_OUTBOX: list[dict] = []

# Remplaçable par les tests (faux serveur HTTP)
_http_transport: httpx.AsyncBaseTransport | None = None
_jeton: dict = {"valeur": None, "expire": 0.0}
_verrou = asyncio.Lock()


class SmsError(Exception):
    """Refus ou panne de l'API SMS. Le message ne contient jamais d'identifiants."""


def fournisseur_sms() -> str:
    choix = settings.SMS_PROVIDER
    configure = bool(settings.ORANGE_SMS_CLIENT_ID and settings.ORANGE_SMS_CLIENT_SECRET)
    if choix == "auto":
        return "orange" if configure else "log"
    if choix == "orange" and not configure:
        return "log"
    return choix


def oublier_jeton() -> None:
    _jeton.update(valeur=None, expire=0.0)


async def _jeton_orange(client: httpx.AsyncClient) -> str:
    async with _verrou:
        if _jeton["valeur"] and time.monotonic() < _jeton["expire"]:
            return _jeton["valeur"]
        identifiants = f"{settings.ORANGE_SMS_CLIENT_ID}:{settings.ORANGE_SMS_CLIENT_SECRET}"
        reponse = await client.post(
            f"{settings.ORANGE_API_URL}/oauth/v3/token",
            headers={
                "Authorization": "Basic " + base64.b64encode(identifiants.encode()).decode(),
                "Accept": "application/json",
            },
            data={"grant_type": "client_credentials"},
        )
        if not reponse.is_success:
            raise SmsError(f"jeton Orange refusé (HTTP {reponse.status_code})")
        corps = reponse.json()
        # Renouvelé une minute avant son expiration
        duree = max(60, int(corps.get("expires_in", 3600)) - 60)
        _jeton.update(valeur=corps["access_token"], expire=time.monotonic() + duree)
        return _jeton["valeur"]


async def _send_orange(telephone: str, message: str) -> None:
    expediteur = f"tel:+{settings.ORANGE_SMS_SENDER}"
    requete: dict = {
        "address": f"tel:{telephone}",
        "senderAddress": expediteur,
        "outboundSMSTextMessage": {"message": message},
    }
    if settings.ORANGE_SMS_SENDER_NAME:
        requete["senderName"] = settings.ORANGE_SMS_SENDER_NAME
    url = (
        f"{settings.ORANGE_API_URL}/smsmessaging/v1/outbound/{quote(expediteur, safe='')}/requests"
    )
    async with httpx.AsyncClient(timeout=10, transport=_http_transport) as client:
        for essai in (1, 2):
            jeton = await _jeton_orange(client)
            reponse = await client.post(
                url,
                json={"outboundSMSMessageRequest": requete},
                headers={"Authorization": f"Bearer {jeton}", "Accept": "application/json"},
            )
            if reponse.is_success:
                return
            if reponse.status_code == 401 and essai == 1:
                oublier_jeton()  # jeton expiré : on en redemande un
                continue
            raise SmsError(f"HTTP {reponse.status_code} : {reponse.text[:300]}")


async def send_sms(telephone: str, message: str) -> bool:
    """Renvoie True si le SMS est parti. Ne lève jamais."""
    if settings.ENVIRONMENT == "test":
        SMS_OUTBOX.append({"to": telephone, "message": message})
        return True

    if fournisseur_sms() == "log":
        if settings.is_production:
            logger.warning("SMS non envoyé (aucun fournisseur configuré)")
        else:
            logger.info(
                "SMS non envoyé (aucun fournisseur configuré), contenu :\nÀ : %s\n%s",
                telephone,
                message,
            )
        return False

    try:
        await _send_orange(telephone, message)
        return True
    except (SmsError, httpx.HTTPError, KeyError, ValueError) as exc:
        logger.error("Échec d'envoi de SMS : %s", exc)
        return False
