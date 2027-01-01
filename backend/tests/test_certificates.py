"""Attestations : nom complet donné une seule fois, correction par l'administration, vérification publique."""

import asyncio

import pytest

from app.core.database import users_collection
from app.services.certificate_service import issue_certificate
from tests.helpers import build_course, login_with_role, new_client

URL = "/api/certificates/holder-name"


async def _student_with_certificate():
    teacher, student = new_client(), new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    await login_with_role(student, "eleve", "student")
    user = await users_collection.find_one({"username": "eleve"})
    certificate = await issue_certificate(str(user["_id"]), ids["course"])
    return student, str(user["_id"]), certificate


async def test_name_is_given_once_and_shown_everywhere():
    student, _, certificate = await _student_with_certificate()
    path = f"/api/certificates/{certificate['id']}"
    before = (await student.get(path)).json()
    assert before["holder_name"] is None and before["course_title"] == "Algèbre"

    r = await student.post(URL, json={"full_name": "  Fanta   N’Diaye-Traoré "})
    assert r.status_code == 200, r.text
    assert r.json()["full_name"] == "Fanta N'Diaye-Traoré"
    assert (await student.post(URL, json={"full_name": "Autre Nom"})).status_code == 409

    assert (await student.get(path)).json()["holder_name"] == "Fanta N'Diaye-Traoré"
    assert (await student.get("/api/certificates/me")).json()[0]["holder_name"] == "Fanta N'Diaye-Traoré"
    async with new_client() as visitor:
        r = await visitor.get(f"/api/certificates/verify/{certificate['certificate_number'].lower()}")
        assert r.json()["holder"] == "Fanta N'Diaye-Traoré"


async def test_two_simultaneous_requests_keep_a_single_name():
    student, _, _ = await _student_with_certificate()
    answers = await asyncio.gather(
        *(student.post(URL, json={"full_name": n}) for n in ("Sira Keïta", "Binta Diarra"))
    )
    assert sorted(r.status_code for r in answers) == [200, 409]


@pytest.mark.parametrize("name", ["", "Fanta", "Fanta 123", "<b>Fanta</b> Traoré", "- -", "A b" * 40])
async def test_invalid_names_are_refused(name):
    student, _, _ = await _student_with_certificate()
    assert (await student.post(URL, json={"full_name": name})).status_code == 422


async def test_bambara_letters_are_accepted():
    student, _, _ = await _student_with_certificate()
    r = await student.post(URL, json={"full_name": "Sɛ́kɔ̀ Jara"})
    assert r.status_code == 200, r.text


async def test_name_requires_a_certificate_and_a_session():
    student = new_client()
    assert (await student.post(URL, json={"full_name": "Sira Keïta"})).status_code == 401
    await login_with_role(student, "eleve", "student")
    assert (await student.post(URL, json={"full_name": "Sira Keïta"})).status_code == 409


async def test_only_an_admin_corrects_the_name():
    student, user_id, _ = await _student_with_certificate()
    await student.post(URL, json={"full_name": "Fanta Traore"})
    assert (await student.put(f"{URL}/{user_id}", json={"full_name": "Fanta Traoré"})).status_code == 403

    admin = new_client()
    await login_with_role(admin, "chef", "admin")
    r = await admin.put(f"{URL}/{user_id}", json={"full_name": "Fanta Traoré"})
    assert r.status_code == 200 and r.json()["full_name"] == "Fanta Traoré"
    users = (await admin.get("/api/users/")).json()
    assert next(u for u in users if u["id"] == user_id)["full_name"] == "Fanta Traoré"
    r = await admin.put(f"{URL}/{'0' * 24}", json={"full_name": "Fanta Traoré"})
    assert r.status_code == 404


async def test_school_names_are_suggested():
    student, _, _ = await _student_with_certificate()
    await users_collection.update_one(
        {"username": "eleve"}, {"$set": {"first_name": "Abdoulaye", "last_name": "Koné"}}
    )
    assert (await student.get(URL)).json() == {"full_name": None, "suggestion": "Abdoulaye Koné"}
