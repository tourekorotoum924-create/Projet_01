"""Contact parent, liens publics et envoi des bilans de la semaine (MongoDB et Redis réels)."""

import re

from app.core.database import parent_contacts_collection
from app.services.email_service import OUTBOX
from app.services.sms_service import SMS_OUTBOX
from app.services.weekly_report_service import send_parent_reports, send_teacher_reports
from tests.helpers import build_course, login_with_role, new_client, submit


def _token(message: str) -> str:
    return re.search(r"/p/[os]/([\w-]+)", message).group(1)


async def _student(name="eleve"):
    c = new_client()
    await login_with_role(c, name, "student")
    return c


async def test_invite_confirm_and_stop():
    SMS_OUTBOX.clear()
    student = await _student()
    assert (await student.get("/api/parents/me")).json() is None

    r = await student.put("/api/parents/me", json={"phone": "76 11 22 33"})
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["status"] == "pending" and body["sent"] is True
    assert "33" in body["phone"] and "11" not in body["phone"]  # numéro masqué
    [sms] = SMS_OUTBOX
    assert sms["to"] == "+22376112233" and "eleve souhaite" in sms["message"]
    token = _token(sms["message"])

    public = new_client()  # le parent n'a pas de compte
    assert (await public.get(f"/api/parents/link/{token}")).json() == {
        "student": "eleve",
        "status": "pending",
    }
    assert (await public.post(f"/api/parents/link/{token}/confirm")).json()["status"] == "active"
    assert (await student.get("/api/parents/me")).json()["status"] == "active"
    assert (await public.post(f"/api/parents/link/{token}/stop")).json()["status"] == "stopped"
    assert (await public.get("/api/parents/link/inconnu")).status_code == 404


async def test_bad_numbers_and_invite_quota():
    SMS_OUTBOX.clear()
    student = await _student()
    assert (
        await student.put("/api/parents/me", json={"phone": "20 11 22 33"})
    ).status_code == 422  # fixe
    for i, phone in enumerate(["76000001", "76000002", "76000003"]):
        assert (await student.put("/api/parents/me", json={"phone": phone})).status_code == 200, i
    assert (await student.put("/api/parents/me", json={"phone": "76000004"})).status_code == 429


async def test_new_number_invalidates_old_link_and_delete():
    SMS_OUTBOX.clear()
    student = await _student()
    await student.put("/api/parents/me", json={"phone": "76112233"})
    old = _token(SMS_OUTBOX[-1]["message"])
    await student.put("/api/parents/me", json={"phone": "66112233"})
    assert (await new_client().post(f"/api/parents/link/{old}/confirm")).status_code == 404
    assert (await student.delete("/api/parents/me")).status_code == 204
    assert (await student.get("/api/parents/me")).json() is None


async def test_weekly_reports_to_parents_and_teacher():
    SMS_OUTBOX.clear()
    OUTBOX.clear()
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    room = (
        await teacher.post("/api/classrooms/", json={"name": "C1", "course_ids": [ids["course"]]})
    ).json()

    student = await _student("awa")
    await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    enrollment = (
        await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    ).json()["id"]
    await student.post(f"/api/progress/lessons/{ids['lesson']}/complete")
    assert (await submit(student, ids, enrollment, "3")).status_code == 200  # quiz raté

    # Parent invité mais pas encore d'accord : aucun bilan
    await student.put("/api/parents/me", json={"phone": "76112233"})
    token = _token(SMS_OUTBOX[-1]["message"])
    SMS_OUTBOX.clear()
    assert (await send_parent_reports())["sent"] == 0

    await new_client().post(f"/api/parents/link/{token}/confirm")
    assert (await send_parent_reports()) == {"sent": 1, "skipped": 0, "failed": 0}
    [sms] = SMS_OUTBOX
    assert sms["to"] == "+22376112233"
    assert "Bilan de awa : 1 lecon(s), 0 quiz réussi(s) sur 1." in sms["message"]
    assert "A revoir : M1" in sms["message"] and sms["message"].endswith(f"/p/s/{token}")

    # Relancé le même jour : rien de plus ; après un arrêt : plus rien
    assert (await send_parent_reports())["sent"] == 0
    await new_client().post(f"/api/parents/link/{token}/stop")
    assert (await send_parent_reports(force=True))["sent"] == 0

    r = await send_teacher_reports()
    assert r["sent"] == 1
    mail = OUTBOX[-1]
    assert mail["to"] == "prof@example.com" and "C1" in mail["subject"]
    assert "awa (en difficulté)" in mail["text"]
    assert (await send_teacher_reports())["sent"] == 0  # déjà envoyé cette semaine


async def test_parent_contacts_are_private():
    student = await _student()
    await student.put("/api/parents/me", json={"phone": "76112233"})
    assert (await new_client().get("/api/parents/me")).status_code == 401
    other = await _student("autre")
    assert (await other.get("/api/parents/me")).json() is None
    assert await parent_contacts_collection.count_documents({}) == 1
