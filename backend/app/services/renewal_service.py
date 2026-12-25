"""
Rappels de fin d'abonnement : le mobile money ne permet pas le prélèvement automatique, alors on prévient.

- RENEWAL_REMINDER_DAYS jours avant l'échéance : « ton abonnement se termine le … » ;
- le jour où il se termine : « ton abonnement est terminé ».
Par SMS si le compte a un numéro vérifié, sinon par e-mail. Chaque rappel n'est envoyé qu'une fois par
échéance (champ `reminders` de l'abonnement) : le script quotidien peut être relancé sans risque.
"""

import logging
from datetime import datetime, timedelta

from app.core.config import settings
from app.core.database import subscriptions_collection, users_collection
from app.services.common import now, oid, to_list
from app.services.email_service import _wrap, send_email
from app.services.sms_service import send_sms
from app.services.weekly_reports import gsm_safe

logger = logging.getLogger(__name__)


def reminder_text(kind: str, until: datetime, link: str) -> str:
    if kind == "before":
        return gsm_safe(
            f"Sira Mathlab : ton abonnement se termine le {until:%d/%m}. "
            f"Renouvelle-le en une minute pour garder tes cours : {link}"
        )
    return gsm_safe(f"Sira Mathlab : ton abonnement est terminé. Pour retrouver tes cours : {link}")


def reminder_key(kind: str, until: datetime) -> str:
    return f"{kind}:{until:%Y-%m-%d}"


async def send_renewal_reminders(*, dry_run: bool = False) -> dict:
    if settings.SUBSCRIPTION_PRICE <= 0:
        return {"sent": 0, "failed": 0}
    current = now()
    soon = current + timedelta(days=settings.RENEWAL_REMINDER_DAYS)
    candidates = await to_list(
        subscriptions_collection.find(
            {"paid_until": {"$gt": current - timedelta(days=1), "$lte": soon}}
        )
    )
    link = f"{settings.PUBLIC_URL.rstrip('/')}/payments"
    sent = failed = 0
    for sub in candidates:
        until = sub["paid_until"]
        kind = "before" if until > current else "expired"
        key = reminder_key(kind, until)
        if key in sub.get("reminders", []):
            continue
        user = await users_collection.find_one(
            {"_id": oid(sub["user_id"])}, {"phone": 1, "email": 1, "username": 1}
        )
        if not user:
            continue
        text = reminder_text(kind, until, link)
        if dry_run:
            print(f"[{user.get('phone') or user.get('email')}] {text}")
            sent += 1
            continue
        if user.get("phone"):
            ok = await send_sms(user["phone"], text)
        elif user.get("email"):
            subject = (
                "Votre abonnement se termine bientôt"
                if kind == "before"
                else "Votre abonnement est terminé"
            )
            ok = await send_email(
                user["email"], subject, text, _wrap(subject, [text], link, "Renouveler")
            )
        else:
            continue
        if ok:
            await subscriptions_collection.update_one(
                {"_id": sub["_id"]}, {"$addToSet": {"reminders": key}}
            )
            sent += 1
        else:
            failed += 1
    return {"sent": sent, "failed": failed}
