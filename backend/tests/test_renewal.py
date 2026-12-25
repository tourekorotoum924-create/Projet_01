"""Rappels de fin d'abonnement (MongoDB et Redis réels)."""

from datetime import UTC, datetime, timedelta

from app.core.database import subscriptions_collection, users_collection
from app.services.common import now
from app.services.email_service import OUTBOX
from app.services.renewal_service import reminder_text, send_renewal_reminders
from app.services.sms_service import SMS_OUTBOX
from tests.helpers import login_with_role, new_client


async def _user(name: str, *, phone: str | None = None) -> str:
    c = new_client()
    await login_with_role(c, name, "student")
    user = await users_collection.find_one({"email": f"{name}@example.com"})
    if phone:
        await users_collection.update_one({"_id": user["_id"]}, {"$set": {"phone": phone}})
    return str(user["_id"])


async def _subscription(user_id: str, until: datetime) -> None:
    await subscriptions_collection.insert_one({"user_id": user_id, "paid_until": until})


def test_texts_stay_in_one_sms():
    until = datetime(2026, 12, 28, tzinfo=UTC)
    before = reminder_text("before", until, "https://siramath.ml/payments")
    assert "se termine le 28/12" in before and len(before) <= 160
    assert "est terminé" in reminder_text("expired", until, "https://x/payments")


async def test_reminders_before_and_after_expiry_once():
    soon = await _user("awa", phone="+22376112233")
    expired = await _user("bakary")  # sans téléphone : e-mail
    later = await _user("cheick")
    SMS_OUTBOX.clear()
    OUTBOX.clear()  # e-mails de confirmation d'inscription
    await _subscription(soon, now() + timedelta(days=2))
    await _subscription(expired, now() - timedelta(hours=3))
    await _subscription(later, now() + timedelta(days=20))

    assert await send_renewal_reminders() == {"sent": 2, "failed": 0}
    [sms] = SMS_OUTBOX
    assert sms["to"] == "+22376112233" and "se termine le" in sms["message"]
    [mail] = OUTBOX
    assert mail["to"] == "bakary@example.com" and "terminé" in mail["subject"]

    # Relancé : rien de plus. Renouvelé puis de nouveau proche de l'échéance : nouveau rappel
    assert (await send_renewal_reminders())["sent"] == 0
    await subscriptions_collection.update_one(
        {"user_id": soon}, {"$set": {"paid_until": now() + timedelta(days=1)}}
    )
    assert (await send_renewal_reminders())["sent"] == 1
