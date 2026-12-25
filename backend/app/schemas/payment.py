from datetime import datetime
from typing import Literal

from app.schemas.base import BaseSchema


class PaymentCreate(BaseSchema):
    # course_id est obligatoire pour kind="course" (vérifié par la route et le service)
    course_id: str | None = None
    method: str
    kind: Literal["course", "subscription"] = "course"
    # Renseignés par le serveur (token et prix) : jamais envoyés par le client
    user_id: str | None = None
    amount: float | None = None


class SubscriptionPaymentCreate(BaseSchema):
    method: str


class PaymentDeclare(BaseSchema):
    """L'acheteur déclare avoir envoyé l'argent : référence reçue par SMS et son numéro."""

    reference: str
    payer_phone: str


class PaymentMethodInfo(BaseSchema):
    value: str
    label: str
    number: str | None = None


class PaymentMethods(BaseSchema):
    currency: str
    methods: list[PaymentMethodInfo]
    online: bool = False  # paiement en ligne (CinetPay) disponible


class PaymentResponse(BaseSchema):
    id: str
    course_id: str | None = None
    kind: str = "course"
    amount: float
    method: str
    status: str
    transaction_id: str
    paid_at: datetime | None = None
    reference: str | None = None
    payer_phone: str | None = None
    declared_at: datetime | None = None
    provider: str | None = None
    provider_status: str | None = None


class PaymentAdminResponse(PaymentResponse):
    user_id: str
    username: str | None = None
    created_at: datetime | None = None


class PaymentWebhook(BaseSchema):
    """Format générique à adapter au prestataire choisi (champs et noms de son API)."""

    transaction_id: str
    status: Literal["success", "failed"]
    amount: float
    reference: str | None = None
