"""
Client CinetPay (paiement en ligne : Orange Money, Moov Money, carte) — API Checkout v2.

- Initialisation : POST {base}/payment -> payment_url, page hébergée par CinetPay où l'acheteur paie.
- Notification : CinetPay appelle notre notify_url (formulaire, en-tête x-token = HMAC-SHA256 des champs
  cpm_*, voir HMAC_FIELDS). Elle ne contient PAS le statut : on le demande toujours à l'API de vérification.
- Vérification : POST {base}/payment/check -> data.status ACCEPTED (payé), REFUSED (échoué),
  WAITING_FOR_CUSTOMER (en attente de validation sur le téléphone).
Documentation : https://docs.cinetpay.com/api/1.0-fr/
"""

import hashlib
import hmac
import re

import httpx

from app.core.config import settings
from app.core.database import simulated_payments_collection

# Ordre de concaténation imposé par CinetPay pour le jeton x-token
HMAC_FIELDS = (
    "cpm_site_id",
    "cpm_trans_id",
    "cpm_trans_date",
    "cpm_amount",
    "cpm_currency",
    "signature",
    "payment_method",
    "cel_phone_num",
    "cpm_phone_prefixe",
    "cpm_language",
    "cpm_version",
    "cpm_payment_config",
    "cpm_page_action",
    "cpm_custom",
    "cpm_designation",
    "cpm_error_message",
)

ACCEPTED, REFUSED = "ACCEPTED", "REFUSED"

# Remplaçable par les tests (faux serveur CinetPay)
_http_transport: httpx.AsyncBaseTransport | None = None


class CinetPayError(Exception):
    """Réponse inattendue de CinetPay (identifiants faux, service indisponible...)."""


def simulated() -> bool:
    """Mode test : aucune requête vers CinetPay, page de paiement factice (/paiement-test/...)."""
    return settings.CINETPAY_SIMULATION and not settings.is_production


def enabled() -> bool:
    return simulated() or bool(settings.CINETPAY_API_KEY and settings.CINETPAY_SITE_ID)


def hmac_token(form: dict[str, str], secret: str) -> str:
    data = "".join(form.get(field, "") for field in HMAC_FIELDS)
    return hmac.new(secret.encode(), data.encode(), hashlib.sha256).hexdigest()


def verify_token(form: dict[str, str], received: str | None, secret: str) -> bool:
    return bool(received) and hmac.compare_digest(
        hmac_token(form, secret), received.strip().lower()
    )


def clean_description(text: str) -> str:
    """CinetPay refuse certains caractères spéciaux dans la description (# / $ _ &)."""
    return re.sub(r"[#/$_&]", " ", text).strip()[:100]


async def _post(path: str, body: dict) -> dict:
    async with httpx.AsyncClient(
        transport=_http_transport,
        timeout=20,
        headers={"User-Agent": "SiraMathlab/1.0"},  # sans User-Agent, CinetPay répond 1010
    ) as client:
        response = await client.post(f"{settings.CINETPAY_BASE_URL.rstrip('/')}/{path}", json=body)
    try:
        return response.json()
    except ValueError as exc:
        raise CinetPayError(f"Réponse illisible ({response.status_code})") from exc


async def init_payment(
    *,
    transaction_id: str,
    amount: int,
    description: str,
    notify_url: str,
    return_url: str,
    customer_id: str,
    metadata: str,
) -> dict:
    """Renvoie {payment_url, payment_token}."""
    if simulated():
        await simulated_payments_collection.insert_one(
            {
                "transaction_id": transaction_id,
                "amount": amount,
                "description": clean_description(description),
                "return_url": return_url,
                "status": "WAITING_FOR_CUSTOMER",
            }
        )
        url = f"{settings.PUBLIC_URL.rstrip('/')}/paiement-test/{transaction_id}"
        return {"payment_url": url, "payment_token": "simulation"}
    data = await _post(
        "payment",
        {
            "apikey": settings.CINETPAY_API_KEY,
            "site_id": settings.CINETPAY_SITE_ID,
            "transaction_id": transaction_id,
            "amount": amount,
            "currency": settings.PAYMENT_CURRENCY,
            "description": clean_description(description),
            "notify_url": notify_url,
            "return_url": return_url,
            "channels": "MOBILE_MONEY",
            "lang": "fr",
            "customer_id": customer_id,
            "metadata": metadata,
        },
    )
    if str(data.get("code")) != "201" or not (data.get("data") or {}).get("payment_url"):
        raise CinetPayError(f"Initialisation refusée : {data.get('code')} {data.get('message')}")
    return {
        "payment_url": data["data"]["payment_url"],
        "payment_token": data["data"].get("payment_token"),
    }


async def check_payment(transaction_id: str) -> dict:
    """Statut d'une transaction : {status, amount, operator_id, payment_method}. Statut UNKNOWN si inconnue."""
    if simulated():
        doc = await simulated_payments_collection.find_one({"transaction_id": transaction_id})
        if not doc:
            return {
                "status": "UNKNOWN",
                "amount": None,
                "operator_id": None,
                "payment_method": None,
            }
        return {
            "status": doc["status"],
            "amount": float(doc["amount"]),
            "operator_id": f"TEST.{transaction_id[:8]}",
            "payment_method": "SIMULATION",
        }
    data = await _post(
        "payment/check",
        {
            "apikey": settings.CINETPAY_API_KEY,
            "site_id": settings.CINETPAY_SITE_ID,
            "transaction_id": transaction_id,
        },
    )
    info = data.get("data") or {}
    if not isinstance(info, dict) or "status" not in info:
        if str(data.get("code")) in {"608", "609", "613", "1010", "403", "429"}:
            raise CinetPayError(f"Vérification refusée : {data.get('code')} {data.get('message')}")
        return {"status": "UNKNOWN", "amount": None, "operator_id": None, "payment_method": None}
    amount = info.get("amount")
    return {
        "status": str(info["status"]).upper(),
        "amount": float(amount) if amount not in (None, "") else None,
        "operator_id": info.get("operator_id"),
        "payment_method": info.get("payment_method"),
    }
