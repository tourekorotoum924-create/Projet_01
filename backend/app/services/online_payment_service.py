"""
Paiement en ligne (CinetPay) d'un paiement « en attente » : cours à l'unité ou abonnement.

1. L'acheteur clique « Payer en ligne » : on initialise une transaction et on le redirige vers CinetPay.
2. CinetPay nous notifie (notify_url) ; au retour (return_url), la page « Mes paiements » demande aussi une
   vérification. Dans les deux cas, le statut vient de l'API de vérification de CinetPay, jamais du navigateur.
3. Transaction acceptée et montant exact : confirm_payment() ouvre l'accès (comme une confirmation manuelle).

Chaque clic crée une nouvelle transaction CinetPay (identifiant unique exigé) ; toutes restent rattachées au
paiement, pour qu'un paiement fait sur un ancien lien soit quand même reconnu.
"""

import logging
from uuid import uuid4

import httpx
from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.core.config import settings
from app.core.database import (
    courses_collection,
    payments_collection,
    simulated_payments_collection,
)
from app.services import cinetpay
from app.services.common import not_found, now, oid, serialize
from app.services.payment_service import confirm_payment

logger = logging.getLogger("app.payments")

CHECKED_TRANSACTIONS = 3  # au retour sur le site : les dernières transactions seulement


def _unavailable() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND, detail="Paiement en ligne non disponible"
    )


async def _description(payment: dict) -> str:
    if payment.get("kind") == "subscription":
        return f"Abonnement Sira Mathlab {settings.SUBSCRIPTION_PERIOD_DAYS} jours"
    course = await courses_collection.find_one({"_id": oid(payment["course_id"])}, {"title": 1})
    return f"Cours {course['title']}" if course else "Cours Sira Mathlab"


async def start_online_payment(payment_id: str, user_id: str) -> dict:
    if not cinetpay.enabled():
        raise _unavailable()
    payment = await payments_collection.find_one({"_id": oid(payment_id, "payment id")})
    if not payment or payment["user_id"] != user_id:
        raise not_found("Payment")
    if payment["status"] != "pending":
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail=f"Payment is {payment['status']}"
        )
    amount = float(payment["amount"])
    if amount != int(amount) or int(amount) % 5:
        # Exigence de CinetPay pour le franc CFA : un prix comme 2502 F doit être corrigé dans le cours
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Montant non accepté par le paiement en ligne (multiple de 5 F CFA attendu)",
        )

    transaction_id = uuid4().hex
    base = settings.PUBLIC_URL.rstrip("/")
    api = f"{base}{settings.API_PREFIX.rstrip('/')}"
    try:
        result = await cinetpay.init_payment(
            transaction_id=transaction_id,
            amount=int(amount),
            description=await _description(payment),
            notify_url=f"{api}/payments/cinetpay/notify",
            return_url=f"{base}/payments?paiement={payment_id}",
            customer_id=user_id,
            metadata=payment_id,
        )
    except (cinetpay.CinetPayError, httpx.HTTPError) as exc:  # réseau, identifiants : on réessaiera
        logger.error("CinetPay : initialisation impossible pour %s : %s", payment_id, exc)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Le service de paiement ne répond pas. Réessayez dans un instant.",
        ) from exc

    await payments_collection.update_one(
        {"_id": payment["_id"]},
        {
            "$set": {
                "provider": "cinetpay",
                "payment_url": result["payment_url"],
                "online_started_at": now(),
            },
            "$push": {"provider_transactions": transaction_id},
        },
    )
    return {"payment_url": result["payment_url"]}


async def _reconcile(payment: dict, transaction_id: str) -> str:
    """Demande le statut à CinetPay et l'applique. Renvoie le statut CinetPay."""
    info = await cinetpay.check_payment(transaction_id)
    await payments_collection.update_one(
        {"_id": payment["_id"]},
        {"$set": {"provider_status": info["status"], "provider_checked_at": now()}},
    )
    if info["status"] != cinetpay.ACCEPTED or payment["status"] == "paid":
        return info["status"]
    if info["amount"] is None or abs(info["amount"] - float(payment["amount"])) > 0.009:
        logger.warning(
            "CinetPay : montant inattendu pour %s (%s au lieu de %s) : non confirmé",
            payment["_id"],
            info["amount"],
            payment["amount"],
        )
        return "AMOUNT_MISMATCH"
    if info.get("operator_id") and not payment.get("reference"):
        try:
            await payments_collection.update_one(
                {"_id": payment["_id"]}, {"$set": {"reference": str(info["operator_id"])[:60]}}
            )
        except DuplicateKeyError:
            pass  # la confirmation ne dépend pas de la référence
    await confirm_payment(str(payment["_id"]))
    return info["status"]


async def handle_notification(form: dict[str, str], x_token: str | None) -> dict:
    """notify_url : toujours répondre 200 à CinetPay, sauf jeton faux (il ne doit pas croire que c'est traité)."""
    if not cinetpay.enabled():
        raise _unavailable()
    secret = settings.CINETPAY_SECRET_KEY
    if secret and not cinetpay.verify_token(form, x_token, secret):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    transaction_id = form.get("cpm_trans_id", "")
    if form.get("cpm_site_id") and form["cpm_site_id"] != settings.CINETPAY_SITE_ID:
        return {"ok": True, "status": "IGNORED"}
    payment = (
        await payments_collection.find_one({"provider_transactions": transaction_id})
        if transaction_id
        else None
    )
    if not payment:
        logger.warning(
            "CinetPay : notification pour une transaction inconnue (%s)", transaction_id[:40]
        )
        return {"ok": True, "status": "UNKNOWN"}
    try:
        return {"ok": True, "status": await _reconcile(payment, transaction_id)}
    except (cinetpay.CinetPayError, httpx.HTTPError) as exc:
        # CinetPay renverra la notification ; le retour sur le site vérifiera aussi
        logger.error("CinetPay : vérification impossible pour %s : %s", transaction_id, exc)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Retry later"
        ) from exc


async def sync_payment(payment_id: str, user_id: str) -> dict:
    """Au retour de CinetPay : vérifie les dernières transactions d'un paiement encore en attente."""
    payment = await payments_collection.find_one({"_id": oid(payment_id, "payment id")})
    if not payment or payment["user_id"] != user_id:
        raise not_found("Payment")
    if payment["status"] == "pending" and cinetpay.enabled():
        for transaction_id in reversed(
            payment.get("provider_transactions", [])[-CHECKED_TRANSACTIONS:]
        ):
            try:
                if await _reconcile(payment, transaction_id) == cinetpay.ACCEPTED:
                    break
            except (cinetpay.CinetPayError, httpx.HTTPError) as exc:
                logger.error("CinetPay : vérification impossible pour %s : %s", transaction_id, exc)
                break
            payment = await payments_collection.find_one({"_id": payment["_id"]})
    return serialize(await payments_collection.find_one({"_id": payment["_id"]}))


# --- Mode test (CINETPAY_SIMULATION, développement seulement) --------------------------------

SIMULATED_RESULTS = {
    "accept": cinetpay.ACCEPTED,
    "refuse": cinetpay.REFUSED,
    "wait": "WAITING_FOR_CUSTOMER",
}


async def _simulated(transaction_id: str, user_id: str) -> tuple[dict, dict]:
    if not cinetpay.simulated():
        raise _unavailable()
    doc = await simulated_payments_collection.find_one({"transaction_id": transaction_id})
    payment = await payments_collection.find_one({"provider_transactions": transaction_id})
    if not doc or not payment or payment["user_id"] != user_id:
        raise not_found("Payment")
    return doc, payment


def _return_path(return_url: str) -> str:
    """Chemin relatif de retour (jamais une autre adresse) : /payments?paiement=<id>."""
    path = (
        "/" + return_url.split("://", 1)[-1].split("/", 1)[-1]
        if "://" in return_url
        else return_url
    )
    return path if path.startswith("/payments") else "/payments"


async def simulation_info(transaction_id: str, user_id: str) -> dict:
    doc, _ = await _simulated(transaction_id, user_id)
    return {
        "amount": doc["amount"],
        "currency": settings.PAYMENT_CURRENCY,
        "description": doc["description"],
        "status": doc["status"],
        "return_path": _return_path(doc["return_url"]),
    }


async def simulate_result(transaction_id: str, user_id: str, result: str) -> dict:
    """Ce que ferait l'acheteur sur la page CinetPay, puis la notification de CinetPay."""
    if result not in SIMULATED_RESULTS:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Résultat inconnu")
    doc, payment = await _simulated(transaction_id, user_id)
    await simulated_payments_collection.update_one(
        {"_id": doc["_id"]}, {"$set": {"status": SIMULATED_RESULTS[result]}}
    )
    await _reconcile(payment, transaction_id)
    return {"return_path": _return_path(doc["return_url"])}
