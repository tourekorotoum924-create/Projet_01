from datetime import timedelta

from app.core.database import subscriptions_collection
from app.services.common import now
from app.services.email_service import OUTBOX, wait_for_emails
from tests.helpers import build_course, login_with_role, new_client


async def _subscribe_and_confirm(student, admin):
    r = await student.post("/api/payments/subscription", json={"method": "card"})
    assert r.status_code == 201, r.text
    payment = r.json()
    r = await admin.post(f"/api/payments/{payment['id']}/confirm")
    assert r.status_code == 200 and r.json()["status"] == "paid", r.text
    return payment


async def test_subscription_status_before_subscribing(client):
    await login_with_role(client, "eleve", "student")
    body = (await client.get("/api/subscriptions/me")).json()
    assert body["enabled"] is True and body["active"] is False
    assert body["price"] == 5.0 and body["period_days"] == 30


async def test_subscription_payment_is_pending_and_idempotent(client):
    await login_with_role(client, "eleve", "student")
    first = await client.post("/api/payments/subscription", json={"method": "card"})
    assert first.status_code == 201
    assert first.json()["kind"] == "subscription"
    assert first.json()["amount"] == 5.0  # montant fixé par le serveur
    assert first.json()["status"] == "pending"

    second = await client.post("/api/payments/subscription", json={"method": "card"})
    assert second.json()["id"] == first.json()["id"]


async def test_student_cannot_confirm_his_own_subscription(client):
    await login_with_role(client, "eleve", "student")
    payment = (await client.post("/api/payments/subscription", json={"method": "card"})).json()
    assert (await client.post(f"/api/payments/{payment['id']}/confirm")).status_code == 403
    assert (await client.get("/api/subscriptions/me")).json()["active"] is False


async def test_confirmation_activates_the_subscription_and_sends_an_email(client):
    async with new_client() as admin:
        await login_with_role(admin, "chef", "admin")
        await login_with_role(client, "eleve", "student")
        OUTBOX.clear()
        await _subscribe_and_confirm(client, admin)
        await wait_for_emails()

    body = (await client.get("/api/subscriptions/me")).json()
    assert body["active"] is True and body["paid_until"] is not None
    assert any("Paiement confirmé" in m["subject"] for m in OUTBOX)


async def test_subscriber_enrolls_in_a_paid_course_without_buying_it(client):
    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client, price=10)

    async with new_client() as admin, new_client() as student:
        await login_with_role(admin, "chef", "admin")
        await login_with_role(student, "eleve", "student")

        body = {"course_id": ids["course"]}
        assert (await student.post("/api/enrollments/", json=body)).status_code == 402

        await _subscribe_and_confirm(student, admin)
        assert (await student.post("/api/enrollments/", json=body)).status_code == 201
        assert (await student.get(f"/api/lessons/{ids['lesson']}")).status_code == 200


async def test_access_stops_when_the_subscription_expires_and_returns_on_renewal(client):
    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client, price=10)

    async with new_client() as admin, new_client() as student:
        await login_with_role(admin, "chef", "admin")
        await login_with_role(student, "eleve", "student")
        await _subscribe_and_confirm(student, admin)
        await student.post("/api/enrollments/", json={"course_id": ids["course"]})

        # Abonnement expiré : le contenu et la progression sont bloqués
        await subscriptions_collection.update_one({}, {"$set": {"paid_until": now() - timedelta(days=1)}})
        assert (await student.get("/api/subscriptions/me")).json()["active"] is False
        assert (await student.get(f"/api/lessons/{ids['lesson']}")).status_code == 402
        assert (await student.post(f"/api/progress/lessons/{ids['lesson']}/complete")).status_code == 402

        # Renouvellement : l'accès revient
        await _subscribe_and_confirm(student, admin)
        assert (await student.get(f"/api/lessons/{ids['lesson']}")).status_code == 200


async def test_renewing_early_adds_to_the_remaining_time(client):
    async with new_client() as admin:
        await login_with_role(admin, "chef", "admin")
        await login_with_role(client, "eleve", "student")
        await _subscribe_and_confirm(client, admin)
        first = await subscriptions_collection.find_one({})
        await _subscribe_and_confirm(client, admin)
        second = await subscriptions_collection.find_one({})
    assert second["paid_until"] - first["paid_until"] == timedelta(days=30)


async def test_course_purchase_still_works_independently(client):
    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client, price=10)

    async with new_client() as admin, new_client() as student:
        await login_with_role(admin, "chef", "admin")
        await login_with_role(student, "eleve", "student")

        r = await student.post("/api/payments/", json={"course_id": ids["course"], "method": "card", "kind": "subscription"})
        assert r.status_code == 201
        # Le client ne peut pas faire passer un paiement de cours pour un abonnement
        assert r.json()["kind"] == "course" and r.json()["amount"] == 10.0

        assert (await admin.post(f"/api/payments/{r.json()['id']}/confirm")).status_code == 200
        assert (await student.get("/api/enrollments/me")).json()[0]["course_id"] == ids["course"]
        assert (await student.get("/api/subscriptions/me")).json()["active"] is False
