"""
Abonnement mensuel : tant qu'il est actif, la personne s'inscrit aux cours payants sans les acheter
un par un. Chaque paiement d'abonnement confirmé prolonge l'accès de SUBSCRIPTION_PERIOD_DAYS jours.
Les inscriptions obtenues ainsi (via_subscription) cessent d'être accessibles à l'expiration.
"""

from datetime import datetime, timedelta

from fastapi import HTTPException, status

from app.core.config import settings
from app.core.database import subscriptions_collection
from app.services.common import now
from app.services.licence import licence_covers


def subscriptions_enabled() -> bool:
    return settings.SUBSCRIPTION_PRICE > 0


async def get_subscription(user_id: str) -> dict:
    doc = await subscriptions_collection.find_one({"user_id": user_id})
    paid_until: datetime | None = doc["paid_until"] if doc else None
    return {
        "enabled": subscriptions_enabled(),
        "active": bool(subscriptions_enabled() and paid_until and paid_until > now()),
        "paid_until": paid_until,
        "price": settings.SUBSCRIPTION_PRICE,
        "period_days": settings.SUBSCRIPTION_PERIOD_DAYS,
    }


async def has_active_subscription(user_id: str) -> bool:
    return (await get_subscription(user_id))["active"]


async def extend_subscription(user_id: str) -> datetime:
    """Prolonge à partir de la fin actuelle si elle est future (pas de jours perdus en renouvelant tôt)."""
    current = await subscriptions_collection.find_one({"user_id": user_id})
    base = now()
    if current and current["paid_until"] > base:
        base = current["paid_until"]
    new_until = base + timedelta(days=settings.SUBSCRIPTION_PERIOD_DAYS)

    await subscriptions_collection.update_one(
        {"user_id": user_id},
        {
            "$set": {"paid_until": new_until, "updated_at": now()},
            "$setOnInsert": {"created_at": now()},
        },
        upsert=True,
    )
    return new_until


async def ensure_access_valid(enrollment: dict, course: dict) -> None:
    """Inscription obtenue par abonnement ou par la licence d'une école : 402 quand l'accès a expiré."""
    if (
        enrollment.get("via_licence")
        and course.get("price", 0) > 0
        and not await licence_covers(str(enrollment["user_id"]), str(enrollment["course_id"]))
    ):
        raise HTTPException(
            status_code=status.HTTP_402_PAYMENT_REQUIRED, detail="School licence expired"
        )
    if (
        enrollment.get("via_subscription")
        and course.get("price", 0) > 0
        and not await has_active_subscription(str(enrollment["user_id"]))
    ):
        raise HTTPException(
            status_code=status.HTTP_402_PAYMENT_REQUIRED, detail="Subscription expired"
        )
