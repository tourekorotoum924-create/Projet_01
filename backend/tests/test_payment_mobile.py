import json

from app.core.config import settings
from app.services.mobile_money import sign
from tests.helpers import build_course, login_with_role, new_client


async def _paid_course_and_student(teacher, price=5000, name="eleve"):
    ids = await build_course(teacher, price=price)
    student = new_client()
    await login_with_role(student, name, "student")
    r = await student.post("/api/payments/", json={"course_id": ids["course"], "method": "orange_money"})
    assert r.status_code == 201, r.text
    return ids, student, r.json()


def _signed(payment, status="success", amount=None):
    body = json.dumps(
        {"transaction_id": payment["transaction_id"], "status": status, "amount": amount or payment["amount"]}
    ).encode()
    return body, {"X-Signature": sign(settings.PAYMENT_WEBHOOK_SECRET, body), "Content-Type": "application/json"}


async def test_methods_list_shows_the_merchant_number():
    student = new_client()
    await login_with_role(student, "eleve", "student")
    data = (await student.get("/api/payments/methods")).json()
    assert data["currency"] == "XOF"
    assert data["methods"] == [{"value": "orange_money", "label": "Orange Money", "number": "+22370000000"}]
    assert (await new_client().get("/api/payments/methods")).status_code == 401


async def test_unknown_payment_method_is_refused():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher, price=100)
    student = new_client()
    await login_with_role(student, "eleve", "student")
    r = await student.post("/api/payments/", json={"course_id": ids["course"], "method": "bitcoin"})
    assert r.status_code == 422


async def test_declare_then_admin_confirms():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    _ids, student, payment = await _paid_course_and_student(teacher)

    r = await student.post(
        f"/api/payments/{payment['id']}/declare",
        json={"reference": " mp24 1212ab ", "payer_phone": "70 12 34 56"},
    )
    assert r.status_code == 200, r.text
    assert r.json()["reference"] == "MP241212AB" and r.json()["payer_phone"] == "+22370123456"
    assert r.json()["status"] == "pending"

    # Mauvaises saisies
    bad = await student.post(f"/api/payments/{payment['id']}/declare", json={"reference": "x", "payer_phone": "70123456"})
    assert bad.status_code == 422

    admin = new_client()
    await login_with_role(admin, "chef", "admin")
    pending = (await admin.get("/api/payments/pending")).json()
    assert [p["reference"] for p in pending] == ["MP241212AB"]
    assert pending[0]["username"] == "eleve"
    assert (await student.get("/api/payments/pending")).status_code == 403

    assert (await admin.post(f"/api/payments/{payment['id']}/confirm")).json()["status"] == "paid"
    assert (await admin.get("/api/payments/pending")).json() == []
    # Un paiement confirmé ne peut plus être redéclaré
    again = await student.post(f"/api/payments/{payment['id']}/declare", json={"reference": "ZZZ9999", "payer_phone": "70123456"})
    assert again.status_code == 409


async def test_a_reference_cannot_be_reused_and_payments_are_private():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids, first, p1 = await _paid_course_and_student(teacher, name="premier")
    second = new_client()
    await login_with_role(second, "second", "student")
    p2 = (await second.post("/api/payments/", json={"course_id": ids["course"], "method": "orange_money"})).json()

    body = {"reference": "OM12345678", "payer_phone": "70123456"}
    assert (await first.post(f"/api/payments/{p1['id']}/declare", json=body)).status_code == 200
    assert (await second.post(f"/api/payments/{p2['id']}/declare", json=body)).status_code == 409
    # Déclarer sur le paiement de quelqu'un d'autre : introuvable
    assert (await second.post(f"/api/payments/{p1['id']}/declare", json={**body, "reference": "OM99999999"})).status_code == 404


async def test_webhook_confirms_and_enrolls_idempotently():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids, student, payment = await _paid_course_and_student(teacher)
    hook = new_client()  # sans session : seul la signature compte

    body, headers = _signed(payment)
    for _ in range(2):  # rejeu : sans effet
        r = await hook.post("/api/payments/webhook", content=body, headers=headers)
        assert r.status_code == 200 and r.json() == {"ok": True, "status": "paid"}
    mine = (await student.get("/api/enrollments/me")).json()
    assert [e["course_id"] for e in mine] == [ids["course"]]


async def test_webhook_rejects_bad_signature_and_wrong_amount():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    _ids, student, payment = await _paid_course_and_student(teacher)
    hook = new_client()

    body, headers = _signed(payment)
    assert (await hook.post("/api/payments/webhook", content=body)).status_code == 401  # sans signature
    forged = {**headers, "X-Signature": "0" * 64}
    assert (await hook.post("/api/payments/webhook", content=body, headers=forged)).status_code == 401

    body, headers = _signed(payment, amount=1.0)  # montant faux mais bien signé
    assert (await hook.post("/api/payments/webhook", content=body, headers=headers)).status_code == 409
    assert (await student.get("/api/enrollments/me")).json() == []


async def test_webhook_failure_marks_payment_failed():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    _ids, student, payment = await _paid_course_and_student(teacher)
    body, headers = _signed(payment, status="failed")
    r = await new_client().post("/api/payments/webhook", content=body, headers=headers)
    assert r.json() == {"ok": True, "status": "failed"}
    assert (await student.get("/api/payments/me")).json()[0]["status"] == "failed"
