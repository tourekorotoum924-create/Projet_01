"""
Paiements (cours à l'unité ou abonnement mensuel).

Sans prestataire en ligne, un paiement reste « pending » jusqu'à sa confirmation par un
administrateur (POST /payments/{id}/confirm ou scripts/confirm_payment.py) :
- paiement de cours : la personne est inscrite ;
- abonnement : l'accès est prolongé de SUBSCRIPTION_PERIOD_DAYS jours.
Pour brancher un prestataire, appelle confirm_payment() depuis son webhook (signature vérifiée).
"""

import logging
from uuid import uuid4

from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.core.config import settings
from app.core.database import courses_collection, payments_collection, users_collection
from app.schemas.payment import PaymentCreate, PaymentWebhook
from app.services.common import not_found, now, oid, serialize, to_list
from app.services.email_service import fire_and_forget, payment_confirmed_email, send_email
from app.services.enrollment_service import enroll_user
from app.services.mobile_money import normalize_method, normalize_phone, normalize_reference
from app.services.subscription_service import extend_subscription

logger = logging.getLogger("app.payments")


def _invalid(detail: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=detail)


async def create_payment(data: PaymentCreate) -> dict:
    # user_id et amount sont imposés par la route (token, prix du cours ou de l'abonnement)
    if not data.user_id or data.amount is None:
        raise _invalid("user_id and amount are required")
    try:
        method = normalize_method(data.method)
    except ValueError as exc:
        raise _invalid(str(exc)) from exc

    if data.kind == "course":
        if not data.course_id:
            raise _invalid("course_id is required")
        previous = await payments_collection.find_one(
            {
                "user_id": data.user_id,
                "course_id": data.course_id,
                "kind": {"$ne": "subscription"},
                "status": {"$in": ["pending", "paid"]},
            }
        )
        if previous and previous["status"] == "paid":
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Course already paid")
    else:
        # Un abonnement se renouvelle chaque mois : seul un paiement en attente est réutilisé
        previous = await payments_collection.find_one(
            {"user_id": data.user_id, "kind": "subscription", "status": "pending"}
        )

    if previous:
        return serialize(previous)  # idempotent : un paiement en attente existe déjà

    doc = {
        "user_id": data.user_id,
        "kind": data.kind,
        "course_id": data.course_id if data.kind == "course" else None,
        "amount": float(data.amount),
        "method": method,
        "status": "pending",
        "transaction_id": uuid4().hex,
        "created_at": now(),
        "paid_at": None,
    }
    result = await payments_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)


async def get_payment(payment_id: str) -> dict:
    payment = await payments_collection.find_one({"_id": oid(payment_id, "payment id")})
    if not payment:
        raise not_found("Payment")
    return serialize(payment)


async def get_user_payments(user_id: str) -> list[dict]:
    cursor = payments_collection.find({"user_id": user_id}).sort("created_at", -1)
    return [serialize(p) for p in await to_list(cursor)]


async def _notify_confirmed(user_id: str, label: str) -> None:
    user = await users_collection.find_one({"_id": oid(user_id, "user id")})
    if not user or not user.get("email"):  # compte sans e-mail : rien à envoyer
        return
    subject, text, html = payment_confirmed_email(user["username"], label, settings.PUBLIC_URL.rstrip("/"))
    await send_email(user["email"], subject, text, html)


async def confirm_payment(payment_id: str) -> dict:
    payment = await payments_collection.find_one({"_id": oid(payment_id, "payment id")})
    if not payment:
        raise not_found("Payment")
    if payment["status"] == "paid":
        return serialize(payment)  # idempotent
    if payment["status"] != "pending":
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail=f"Payment is {payment['status']}"
        )

    await payments_collection.update_one(
        {"_id": payment["_id"]}, {"$set": {"status": "paid", "paid_at": now()}}
    )

    if payment.get("kind") == "subscription":
        until = await extend_subscription(payment["user_id"])
        label = f"abonnement actif jusqu'au {until:%d/%m/%Y}"
    else:
        try:
            await enroll_user(payment["user_id"], payment["course_id"], skip_payment_check=True)
        except HTTPException as exc:
            if exc.status_code != status.HTTP_409_CONFLICT:  # déjà inscrit : rien à faire
                raise
        course = await courses_collection.find_one({"_id": oid(payment["course_id"], "course id")})
        label = f"accès au cours « {course['title']} »" if course else "accès au cours"

    fire_and_forget(_notify_confirmed(payment["user_id"], label))
    return serialize(await payments_collection.find_one({"_id": payment["_id"]}))


async def declare_payment(payment_id: str, user_id: str, reference: str, payer_phone: str) -> dict:
    """L'acheteur indique la référence de son transfert ; le paiement reste « pending » jusqu'à vérification."""
    payment = await payments_collection.find_one({"_id": oid(payment_id, "payment id")})
    if not payment or payment["user_id"] != user_id:
        raise not_found("Payment")  # ne révèle pas l'existence du paiement d'autrui
    if payment["status"] != "pending":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=f"Payment is {payment['status']}")
    try:
        ref = normalize_reference(reference)
        phone = normalize_phone(payer_phone)
    except ValueError as exc:
        raise _invalid(str(exc)) from exc

    try:
        await payments_collection.update_one(
            {"_id": payment["_id"]},
            {"$set": {"reference": ref, "payer_phone": phone, "declared_at": now()}},
        )
    except DuplicateKeyError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="This transaction reference was already used"
        ) from exc
    return serialize(await payments_collection.find_one({"_id": payment["_id"]}))


async def list_pending_payments() -> list[dict]:
    """Pour l'administration : paiements en attente, les déclarés (référence fournie) en premier."""
    docs = await to_list(payments_collection.find({"status": "pending"}).sort("created_at", 1))
    docs.sort(key=lambda p: 0 if p.get("reference") else 1)
    names: dict[str, str | None] = {}
    out = []
    for doc in docs:
        uid = doc["user_id"]
        if uid not in names:
            user = await users_collection.find_one({"_id": oid(uid, "user id")}, {"username": 1})
            names[uid] = user["username"] if user else None
        out.append({**serialize(doc), "username": names[uid]})
    return out


async def process_webhook(data: PaymentWebhook) -> dict:
    """Notification signée d'un prestataire : confirme ou refuse. Idempotente (un rejeu ne change rien)."""
    payment = await payments_collection.find_one({"transaction_id": data.transaction_id})
    if not payment:
        raise not_found("Payment")
    # Le montant reçu doit être exactement celui attendu : sinon rien n'est confirmé
    if abs(float(payment["amount"]) - data.amount) > 0.009:
        logger.warning("webhook: montant inattendu pour %s (%s au lieu de %s)", payment["_id"], data.amount, payment["amount"])
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Amount mismatch")

    if data.reference and not payment.get("reference"):
        try:
            await payments_collection.update_one(
                {"_id": payment["_id"]}, {"$set": {"reference": normalize_reference(data.reference)}}
            )
        except (ValueError, DuplicateKeyError):
            pass  # la confirmation ne dépend pas de la référence

    if data.status == "failed":
        if payment["status"] == "pending":
            await payments_collection.update_one({"_id": payment["_id"]}, {"$set": {"status": "failed"}})
        return {"ok": True, "status": "failed" if payment["status"] == "pending" else payment["status"]}

    confirmed = await confirm_payment(str(payment["_id"]))
    return {"ok": True, "status": confirmed["status"]}
