"""Paiement en ligne CinetPay, avec un faux serveur CinetPay (MongoDB et Redis réels)."""

import json
from urllib.parse import urlencode

import httpx
import pytest

from app.core.config import settings
from app.services import cinetpay
from tests.helpers import build_course, login_with_role, new_client

SECRET = "s" * 40


class FakeCinetPay:
    """Imite l'API Checkout v2 : /payment (initialisation) et /payment/check (statut)."""

    def __init__(self):
        self.inits: list[dict] = []
        self.status: dict[str, tuple[str, float]] = {}  # transaction -> (statut, montant)
        self.down = False

    def handler(self, request: httpx.Request) -> httpx.Response:
        if self.down:
            return httpx.Response(503, text="maintenance")
        body = json.loads(request.content)
        assert body["apikey"] == "cle-api" and body["site_id"] == "123456"
        assert request.headers.get("user-agent")
        if request.url.path.endswith("/payment"):
            self.inits.append(body)
            self.status.setdefault(
                body["transaction_id"], ("WAITING_FOR_CUSTOMER", float(body["amount"]))
            )
            return httpx.Response(
                200,
                json={
                    "code": "201",
                    "message": "CREATED",
                    "data": {
                        "payment_token": "tok",
                        "payment_url": f"https://checkout.cinetpay.com/payment/{body['transaction_id']}",
                    },
                },
            )
        status, amount = self.status.get(body["transaction_id"], (None, None))
        if status is None:
            return httpx.Response(
                200, json={"code": "662", "message": "WAITING_CUSTOMER_PAYMENT", "data": None}
            )
        code = "00" if status == "ACCEPTED" else "627"
        return httpx.Response(
            200,
            json={
                "code": code,
                "message": status,
                "data": {
                    "amount": str(int(amount)),
                    "currency": "XOF",
                    "status": status,
                    "operator_id": "MP2612.1",
                },
            },
        )


@pytest.fixture
def fake(monkeypatch):
    server = FakeCinetPay()
    monkeypatch.setattr(settings, "CINETPAY_API_KEY", "cle-api")
    monkeypatch.setattr(settings, "CINETPAY_SITE_ID", "123456")
    monkeypatch.setattr(settings, "CINETPAY_SECRET_KEY", SECRET)
    monkeypatch.setattr(cinetpay, "_http_transport", httpx.MockTransport(server.handler))
    return server


def _notification(transaction_id: str, secret: str = SECRET) -> tuple[str, dict]:
    form = {
        "cpm_site_id": "123456",
        "cpm_trans_id": transaction_id,
        "cpm_trans_date": "2026-12-25 15:00:00",
        "cpm_amount": "5",
        "cpm_currency": "XOF",
        "signature": "sig",
        "payment_method": "OMML",
        "cel_phone_num": "76112233",
        "cpm_phone_prefixe": "223",
        "cpm_language": "fr",
        "cpm_version": "V4",
        "cpm_payment_config": "Single",
        "cpm_page_action": "Payment",
        "cpm_custom": "",
        "cpm_designation": "Abonnement",
        "cpm_error_message": "SUCCES",
    }
    headers = {
        "x-token": cinetpay.hmac_token(form, secret),
        "content-type": "application/x-www-form-urlencoded",
    }
    return urlencode(form), headers


async def _student_with_subscription_payment():
    student = new_client()
    await login_with_role(student, "eleve", "student")
    payment = (
        await student.post("/api/payments/subscription", json={"method": "orange_money"})
    ).json()
    return student, payment


async def test_disabled_without_keys():
    student, payment = await _student_with_subscription_payment()
    assert (await student.get("/api/payments/methods")).json()["online"] is False
    assert (await student.post(f"/api/payments/{payment['id']}/online")).status_code == 404


async def test_full_online_payment_with_notification(fake):
    student, payment = await _student_with_subscription_payment()
    assert (await student.get("/api/payments/methods")).json()["online"] is True

    r = await student.post(f"/api/payments/{payment['id']}/online")
    assert r.status_code == 200, r.text
    assert r.json()["payment_url"].startswith("https://checkout.cinetpay.com/")
    [init] = fake.inits
    assert init["amount"] == 5 and init["currency"] == "XOF" and init["channels"] == "MOBILE_MONEY"
    assert init["notify_url"].endswith("/api/payments/cinetpay/notify")
    assert init["return_url"].endswith(f"/payments?paiement={payment['id']}")
    tx = init["transaction_id"]

    public = new_client()
    assert (await public.get("/api/payments/cinetpay/notify")).status_code == 200  # test d'adresse

    # Notification pendant que le client n'a pas encore validé : rien ne change
    body, headers = _notification(tx)
    assert (
        await public.post("/api/payments/cinetpay/notify", content=body, headers=headers)
    ).json()["status"] == ("WAITING_FOR_CUSTOMER")
    assert (await student.get(f"/api/payments/{payment['id']}")).json()["status"] == "pending"

    fake.status[tx] = ("ACCEPTED", 5.0)
    r = await public.post("/api/payments/cinetpay/notify", content=body, headers=headers)
    assert r.json() == {"ok": True, "status": "ACCEPTED"}
    paid = (await student.get(f"/api/payments/{payment['id']}")).json()
    assert paid["status"] == "paid" and paid["reference"] == "MP2612.1"
    assert (await student.get("/api/subscriptions/me")).json()["active"] is True

    # Rejeu : sans effet
    assert (
        await public.post("/api/payments/cinetpay/notify", content=body, headers=headers)
    ).status_code == 200


async def test_forged_or_unknown_notifications(fake):
    student, payment = await _student_with_subscription_payment()
    await student.post(f"/api/payments/{payment['id']}/online")
    tx = fake.inits[0]["transaction_id"]
    fake.status[tx] = ("ACCEPTED", 5.0)
    public = new_client()

    body, headers = _notification(tx, secret="mauvais-secret")
    assert (
        await public.post("/api/payments/cinetpay/notify", content=body, headers=headers)
    ).status_code == 401
    body, headers = _notification("inconnue")
    assert (
        await public.post("/api/payments/cinetpay/notify", content=body, headers=headers)
    ).json()["status"] == "UNKNOWN"
    assert (await student.get(f"/api/payments/{payment['id']}")).json()["status"] == "pending"


async def test_sync_on_return_and_older_link(fake):
    student, payment = await _student_with_subscription_payment()
    await student.post(f"/api/payments/{payment['id']}/online")
    await student.post(f"/api/payments/{payment['id']}/online")  # 2e clic : nouvelle transaction
    first, second = (i["transaction_id"] for i in fake.inits)
    assert first != second

    assert (await student.post(f"/api/payments/{payment['id']}/sync")).json()["status"] == "pending"
    fake.status[first] = ("ACCEPTED", 5.0)  # payé avec le premier lien
    r = (await student.post(f"/api/payments/{payment['id']}/sync")).json()
    assert r["status"] == "paid" and r["provider_status"] == "ACCEPTED"


async def test_amount_mismatch_is_not_confirmed(fake):
    student, payment = await _student_with_subscription_payment()
    await student.post(f"/api/payments/{payment['id']}/online")
    tx = fake.inits[0]["transaction_id"]
    fake.status[tx] = ("ACCEPTED", 100.0)
    r = (await student.post(f"/api/payments/{payment['id']}/sync")).json()
    assert r["status"] == "pending"


async def test_refused_payment_can_be_retried(fake):
    student, payment = await _student_with_subscription_payment()
    await student.post(f"/api/payments/{payment['id']}/online")
    fake.status[fake.inits[0]["transaction_id"]] = ("REFUSED", 5.0)
    r = (await student.post(f"/api/payments/{payment['id']}/sync")).json()
    assert r["status"] == "pending" and r["provider_status"] == "REFUSED"
    assert (await student.post(f"/api/payments/{payment['id']}/online")).status_code == 200


async def test_only_owner_and_valid_amounts(fake):
    student, payment = await _student_with_subscription_payment()
    other = new_client()
    await login_with_role(other, "autre", "student")
    assert (await other.post(f"/api/payments/{payment['id']}/online")).status_code == 404
    assert (await other.post(f"/api/payments/{payment['id']}/sync")).status_code == 404

    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher, price=2502)  # pas un multiple de 5
    course_payment = (
        await student.post(
            "/api/payments/", json={"course_id": ids["course"], "method": "orange_money"}
        )
    ).json()
    assert (await student.post(f"/api/payments/{course_payment['id']}/online")).status_code == 409


async def test_provider_down(fake):
    student, payment = await _student_with_subscription_payment()
    fake.down = True
    r = await student.post(f"/api/payments/{payment['id']}/online")
    assert r.status_code == 502
