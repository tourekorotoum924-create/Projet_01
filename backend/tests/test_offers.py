"""Page Tarifs : les trois formules, l'accès à la banque par abonnement ou licence, et les demandes de licence."""

from datetime import timedelta

from app.core.database import (
    courses_collection,
    licence_requests_collection,
    organizations_collection,
    subscriptions_collection,
    users_collection,
)
from app.services.bac_service import PRODUCT
from app.services.common import now, oid
from app.services.offers_service import licence_quote
from tests.helpers import build_course, login_with_role, new_client

SUBJECT = "bac-001"


async def _bank(price: float = 10000) -> str:
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher, price=price)
    await courses_collection.update_one({"title": "Algèbre", "price": price}, {"$set": {"product": PRODUCT}})
    return ids["course"]


async def _student(name: str = "eleve"):
    c = new_client()
    await login_with_role(c, name, "student")
    user = await users_collection.find_one({"email": f"{name}@example.com"})
    return c, str(user["_id"])


def _request(**extra) -> dict:
    return {
        "school": "Lycée Askia",
        "city": "Bamako",
        "contact_name": "M. Traoré",
        "phone": "+223 70 00 00 00",
        "students": 12,
        **extra,
    }


def test_the_licence_quote_never_goes_below_the_minimum():
    assert licence_quote(12) == {"seats": 30, "total": 75000}
    assert licence_quote(120) == {"seats": 120, "total": 300000}


async def test_the_offers_list_the_three_formulas():
    body = (await new_client().get("/api/site/offers")).json()
    assert body["pass_bac"]["available"] is False  # banque pas encore en vente
    assert body["subscription"] == {"available": True, "price": 5.0, "period_days": 30}
    assert body["licence"] == {"available": True, "price_per_student": 2500.0, "min_seats": 30}

    course_id = await _bank()
    body = (await new_client().get("/api/site/offers")).json()
    assert body["pass_bac"]["available"] is True
    assert body["pass_bac"]["course_id"] == course_id and body["pass_bac"]["price"] == 10000
    assert body["pass_bac"]["subjects"] >= 100


async def test_an_active_subscription_opens_the_bank_without_enrolling():
    await _bank()
    student, user_id = await _student()
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}")).status_code == 402

    await subscriptions_collection.insert_one({"user_id": user_id, "paid_until": now() + timedelta(days=10)})
    assert (await student.get("/api/bac/subjects")).json()["access"] is True
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}")).status_code == 200

    await subscriptions_collection.update_one(
        {"user_id": user_id}, {"$set": {"paid_until": now() - timedelta(days=1)}}
    )
    assert (await student.get(f"/api/bac/subjects/{SUBJECT}")).status_code == 402


async def test_a_school_licence_that_includes_the_bank_opens_it():
    course_id = await _bank()
    student, user_id = await _student()
    org = await organizations_collection.insert_one(
        {"name": "Lycée Askia", "licence_until": now() + timedelta(days=200), "course_ids": [course_id]}
    )
    await users_collection.update_one({"_id": oid(user_id)}, {"$set": {"organization_id": str(org.inserted_id)}})
    assert (await student.get("/api/bac/subjects")).json()["access"] is True

    # Licence sans la banque : pas d'accès
    await organizations_collection.update_one({"_id": org.inserted_id}, {"$set": {"course_ids": []}})
    assert (await student.get("/api/bac/subjects")).json()["access"] is False


async def test_a_school_asks_for_a_licence_and_the_admin_follows_it_up():
    r = await new_client().post("/api/site/licence-requests", json=_request())
    assert r.status_code == 201, r.text
    assert r.json()["quote"] == {"seats": 30, "total": 75000}
    saved = await licence_requests_collection.find_one({"school": "Lycée Askia"})
    assert saved["status"] == "new" and saved["total"] == 75000 and saved["contact_name"] == "M. Traoré"

    # Champ piège rempli : succès factice, rien d'enregistré
    r = await new_client().post("/api/site/licence-requests", json=_request(school="Robot", website="x"))
    assert r.status_code == 201
    assert await licence_requests_collection.count_documents({}) == 1

    # Données invalides
    assert (await new_client().post("/api/site/licence-requests", json=_request(students=0))).status_code == 422
    assert (await new_client().post("/api/site/licence-requests", json=_request(phone="abc"))).status_code == 422

    student, _ = await _student()
    assert (await student.get("/api/site/admin/licence-requests")).status_code == 403

    admin = new_client()
    await login_with_role(admin, "chef", "admin")
    rows = (await admin.get("/api/site/admin/licence-requests")).json()
    assert len(rows) == 1 and rows[0]["students"] == 12
    r = await admin.patch(f"/api/site/admin/licence-requests/{rows[0]['id']}", json={"status": "contacted"})
    assert r.status_code == 200 and r.json()["status"] == "contacted"
    assert (
        await admin.patch(f"/api/site/admin/licence-requests/{rows[0]['id']}", json={"status": "paid"})
    ).status_code == 422
    assert (await admin.delete(f"/api/site/admin/licence-requests/{rows[0]['id']}")).status_code == 200
    assert await licence_requests_collection.count_documents({}) == 0
