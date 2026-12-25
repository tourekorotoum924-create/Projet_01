import json
from urllib.parse import parse_qs

from fastapi import APIRouter, Depends, Header, HTTPException, Request, status

from app.core.config import settings
from app.core.permissions import ensure_owner_or_admin, get_current_user_id, require_admin
from app.core.security import get_current_user_payload
from app.schemas.payment import (
    PaymentAdminResponse,
    PaymentCreate,
    PaymentDeclare,
    PaymentMethods,
    PaymentResponse,
    PaymentWebhook,
    SubscriptionPaymentCreate,
)
from app.services import cinetpay, online_payment_service
from app.services.course_service import get_course
from app.services.mobile_money import available_methods, verify_signature
from app.services.payment_service import (
    confirm_payment,
    create_payment,
    declare_payment,
    get_payment,
    get_user_payments,
    list_pending_payments,
    process_webhook,
)
from app.services.subscription_service import subscriptions_enabled

router = APIRouter(prefix="/payments", tags=["Payments"])


# Le client n'envoie que course_id et method.
# Le montant vient du prix du cours, l'utilisateur vient du token.
@router.post("/", response_model=PaymentResponse, status_code=status.HTTP_201_CREATED)
async def create(
    payload: PaymentCreate,
    user_id: str = Depends(get_current_user_id),
):
    if not payload.course_id:
        raise HTTPException(status_code=422, detail="course_id is required")
    course = await get_course(payload.course_id)  # 404 si absent ou inactif
    price = course.get("price", 0)
    if price <= 0:
        raise HTTPException(status_code=400, detail="This course is free: enroll directly")

    return await create_payment(
        payload.model_copy(update={"user_id": user_id, "amount": float(price), "kind": "course"})
    )


# Abonnement mensuel : le montant vient de la configuration serveur
@router.post("/subscription", response_model=PaymentResponse, status_code=status.HTTP_201_CREATED)
async def subscribe(
    body: SubscriptionPaymentCreate,
    user_id: str = Depends(get_current_user_id),
):
    if not subscriptions_enabled():
        raise HTTPException(status_code=400, detail="Subscriptions are not enabled")
    return await create_payment(
        PaymentCreate(
            method=body.method,
            kind="subscription",
            user_id=user_id,
            amount=settings.SUBSCRIPTION_PRICE,
        )
    )


# Moyens de paiement proposés (numéros marchands inclus) : l'acheteur sait où envoyer l'argent
@router.get("/methods", response_model=PaymentMethods)
async def methods(_: str = Depends(get_current_user_id)):
    return {
        "currency": settings.PAYMENT_CURRENCY,
        "methods": available_methods(),
        "online": cinetpay.enabled(),
    }


# Notification de CinetPay (formulaire, en-tête x-token). GET : CinetPay vérifie que l'adresse répond.
@router.get("/cinetpay/notify")
async def cinetpay_ping():
    return {"ok": True}


@router.post("/cinetpay/notify")
async def cinetpay_notify(request: Request, x_token: str | None = Header(default=None)):
    body = await request.body()
    if request.headers.get("content-type", "").startswith("application/json"):
        try:
            raw = json.loads(body or b"{}")
        except ValueError as exc:
            raise HTTPException(status_code=422, detail="Invalid payload") from exc
        form = (
            {str(k): "" if v is None else str(v) for k, v in raw.items()}
            if isinstance(raw, dict)
            else {}
        )
    else:
        form = {
            k: v[0]
            for k, v in parse_qs(body.decode("utf-8", "replace"), keep_blank_values=True).items()
        }
    return await online_payment_service.handle_notification(form, x_token)


# Notification d'un prestataire de paiement, signée en HMAC-SHA256 (en-tête X-Signature)
@router.post("/webhook")
async def webhook(request: Request, x_signature: str | None = Header(default=None)):
    secret = settings.PAYMENT_WEBHOOK_SECRET
    if not secret:
        raise HTTPException(status_code=404, detail="Not found")  # fonction désactivée
    body = await request.body()
    if not verify_signature(secret, body, x_signature):
        raise HTTPException(status_code=401, detail="Invalid signature")
    try:
        data = PaymentWebhook.model_validate_json(body)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="Invalid payload") from exc
    return await process_webhook(data)


# Paiements en attente, avec référence et numéro déclarés : à confirmer par l'administration
@router.get(
    "/pending",
    response_model=list[PaymentAdminResponse],
    dependencies=[Depends(require_admin)],
)
async def pending():
    return await list_pending_payments()


@router.get("/me", response_model=list[PaymentResponse])
async def my_payments(user_id: str = Depends(get_current_user_id)):
    return await get_user_payments(user_id)


@router.get(
    "/user/{user_id}",
    response_model=list[PaymentResponse],
    dependencies=[Depends(require_admin)],
)
async def user_payments(user_id: str):
    return await get_user_payments(user_id)


# Mode test (CINETPAY_SIMULATION, développement) : page de paiement factice, aucun argent
@router.get("/simulation/{transaction_id}")
async def simulation_info(transaction_id: str, user_id: str = Depends(get_current_user_id)):
    return await online_payment_service.simulation_info(transaction_id, user_id)


@router.post("/simulation/{transaction_id}/{result}")
async def simulation_result(
    transaction_id: str, result: str, user_id: str = Depends(get_current_user_id)
):
    return await online_payment_service.simulate_result(transaction_id, user_id, result)


# Paiement en ligne : renvoie l'adresse de la page CinetPay où payer
@router.post("/{payment_id}/online")
async def pay_online(payment_id: str, user_id: str = Depends(get_current_user_id)):
    return await online_payment_service.start_online_payment(payment_id, user_id)


# Retour de CinetPay : demande le statut réel de la transaction (le navigateur n'est jamais cru)
@router.post("/{payment_id}/sync", response_model=PaymentResponse)
async def sync(payment_id: str, user_id: str = Depends(get_current_user_id)):
    return await online_payment_service.sync_payment(payment_id, user_id)


# L'acheteur déclare sa référence de transfert (reçue par SMS) et son numéro
@router.post("/{payment_id}/declare", response_model=PaymentResponse)
async def declare(
    payment_id: str,
    body: PaymentDeclare,
    user_id: str = Depends(get_current_user_id),
):
    return await declare_payment(payment_id, user_id, body.reference, body.payer_phone)


# Confirmation manuelle (ou appel depuis le webhook d'un prestataire) : inscrit la personne
@router.post(
    "/{payment_id}/confirm",
    response_model=PaymentResponse,
    dependencies=[Depends(require_admin)],
)
async def confirm(payment_id: str):
    return await confirm_payment(payment_id)


@router.get("/{payment_id}", response_model=PaymentResponse)
async def get_one(
    payment_id: str,
    payload: dict = Depends(get_current_user_payload),
):
    payment = await get_payment(payment_id)
    ensure_owner_or_admin(payment, payload)  # champ "user_id"
    return payment
