"""Mode test du paiement en ligne (CINETPAY_SIMULATION) : parcours complet sans argent ni CinetPay."""

import pytest

from app.core.config import settings
from tests.helpers import login_with_role, new_client


@pytest.fixture
def simulation(monkeypatch):
    monkeypatch.setattr(settings, "CINETPAY_SIMULATION", True)


async def _payment():
    student = new_client()
    await login_with_role(student, "eleve", "student")
    payment = (
        await student.post("/api/payments/subscription", json={"method": "orange_money"})
    ).json()
    return student, payment


async def _start(student, payment) -> str:
    r = await student.post(f"/api/payments/{payment['id']}/online")
    assert r.status_code == 200, r.text
    url = r.json()["payment_url"]
    assert "/paiement-test/" in url
    return url.rsplit("/", 1)[1]


async def test_simulated_success_opens_access(simulation):
    student, payment = await _payment()
    assert (await student.get("/api/payments/methods")).json()["online"] is True
    tx = await _start(student, payment)

    info = (await student.get(f"/api/payments/simulation/{tx}")).json()
    assert info["amount"] == 5 and info["status"] == "WAITING_FOR_CUSTOMER"
    assert info["return_path"] == f"/payments?paiement={payment['id']}"

    r = (await student.post(f"/api/payments/simulation/{tx}/accept")).json()
    assert r["return_path"] == f"/payments?paiement={payment['id']}"
    assert (await student.get(f"/api/payments/{payment['id']}")).json()["status"] == "paid"
    assert (await student.get("/api/subscriptions/me")).json()["active"] is True


async def test_simulated_refusal_then_retry(simulation):
    student, payment = await _payment()
    tx = await _start(student, payment)
    await student.post(f"/api/payments/simulation/{tx}/refuse")
    synced = (await student.post(f"/api/payments/{payment['id']}/sync")).json()
    assert synced["status"] == "pending" and synced["provider_status"] == "REFUSED"
    tx2 = await _start(student, payment)
    await student.post(f"/api/payments/simulation/{tx2}/accept")
    assert (await student.get(f"/api/payments/{payment['id']}")).json()["status"] == "paid"


async def test_simulation_is_private_and_off_by_default(simulation, monkeypatch):
    student, payment = await _payment()
    tx = await _start(student, payment)
    other = new_client()
    await login_with_role(other, "autre", "student")
    assert (await other.post(f"/api/payments/simulation/{tx}/accept")).status_code == 404
    assert (await student.post(f"/api/payments/simulation/{tx}/gratuit")).status_code == 400

    monkeypatch.setattr(settings, "CINETPAY_SIMULATION", False)
    assert (await student.post(f"/api/payments/simulation/{tx}/accept")).status_code == 404
    assert (await student.get(f"/api/payments/{payment['id']}")).json()["status"] == "pending"
