from datetime import datetime

from app.schemas.base import BaseSchema


class SubscriptionStatusResponse(BaseSchema):
    enabled: bool
    active: bool
    paid_until: datetime | None = None
    price: float
    period_days: int
