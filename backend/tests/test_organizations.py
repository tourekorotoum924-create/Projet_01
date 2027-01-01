"""Écoles sous licence : création, direction, enseignants, import CSV, accès aux cours (MongoDB et Redis réels)."""

from datetime import timedelta

import pytest_asyncio

from app.core import rate_limit
from app.core.database import organizations_collection, users_collection
from app.services.common import now
from tests.helpers import PASSWORD, build_course, login_with_role, new_client

CSV = "prénom;nom;téléphone;classe\nAïssata;Traoré;76 11 22 33;Tle C1\nMoussa;Diarra;66 11 22 33;Tle C1\nAwa;Keita;77 11 22 33;Tle C2\n"


@pytest_asyncio.fixture(autouse=True)
async def many_logins(monkeypatch):
    """Ces scénarios connectent beaucoup de comptes depuis la même adresse : on lève la limite de connexion."""
    original = rate_limit._count

    async def count(key, window_seconds):
        return 1 if key.startswith("rl:login:") else await original(key, window_seconds)

    monkeypatch.setattr(rate_limit, "_count", count)
    yield


async def _setup(seats=10):
    """Une école avec un cours payant sous licence, et son directeur connecté."""
    admin = new_client()
    await login_with_role(admin, "chef", "admin")
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher, price=2500)
    until = (now() + timedelta(days=200)).date().isoformat()
    r = await admin.post(
        "/api/organizations/",
        json={
            "name": "Lycée Badalabougou",
            "city": "Bamako",
            "seats": seats,
            "licence_until": until,
            "course_ids": [ids["course"]],
        },
    )
    assert r.status_code == 201, r.text
    org = r.json()
    assert org["licence_active"] is True and org["courses"][0]["id"] == ids["course"]

    director = new_client()
    await login_with_role(director, "direction", "student")
    r = await admin.post(
        f"/api/organizations/{org['id']}/directors", json={"identifier": "direction@example.com"}
    )
    assert r.status_code == 200, r.text
    # Nouveau rôle : la direction se reconnecte
    director = new_client()
    r = await director.post(
        "/api/auth/login", json={"email": "direction@example.com", "password": PASSWORD}
    )
    assert r.json()["user"]["org_role"] == "director" and r.json()["user"]["role"] == "instructor"
    return admin, director, org, ids


async def test_only_platform_admin_manages_schools():
    _, director, _org, _ = await _setup()
    assert (
        await director.post("/api/organizations/", json={"name": "X", "seats": 5})
    ).status_code == 403
    assert (await director.get("/api/organizations/")).status_code == 403
    student = new_client()
    await login_with_role(student, "eleve", "student")
    assert (await student.get("/api/organizations/mine")).status_code == 403
    teacher = new_client()
    await login_with_role(teacher, "autreprof", "instructor")
    assert (await teacher.get("/api/organizations/mine")).status_code == 403  # pas directeur


def _credentials(result: dict) -> dict[str, tuple[str, str]]:
    """Fiche téléchargée : prénom -> (identifiant, mot de passe provisoire)."""
    lines = result["credentials_csv"].lstrip("\ufeff").splitlines()[1:]
    return {cols[0]: (cols[3], cols[4]) for cols in (line.split(";") for line in lines)}


async def _first_login(login: str, temporary: str):
    """Première connexion : identifiant + mot de passe provisoire, puis choix du mot de passe."""
    student = new_client()
    r = await student.post("/api/auth/login", json={"username": login, "password": temporary})
    assert r.status_code == 200, r.text
    assert r.json()["user"]["must_change_password"] is True
    r = await student.put(
        "/api/auth/change-password", json={"old_password": temporary, "new_password": PASSWORD}
    )
    assert r.status_code == 200, r.text
    assert (
        await student.post("/api/auth/refresh")
    ).status_code == 200  # nouveau jeton, sans la restriction
    return student


async def test_import_preview_then_commit_creates_accounts_and_classes():
    _, director, _org, ids = await _setup()
    preview = (
        await director.post("/api/organizations/mine/import/preview", json={"csv": CSV})
    ).json()
    assert preview["valid"] is True
    assert preview["summary"] == {
        "create": 3,
        "attach": 0,
        "already": 0,
        "errors": 0,
        "seats_left": 10,
        "parents": 0,
    }
    assert await users_collection.count_documents({"org_role": "student"}) == 0  # rien d'écrit

    r = await director.post("/api/organizations/mine/import", json={"csv": CSV})
    assert r.status_code == 200, r.text
    result = r.json()
    assert result["created"] == 3 and result["classrooms"] == 2
    creds = _credentials(result)
    login, temporary = creds["Aïssata"]
    assert login == "aissata.traore"

    # Le numéro donné par l'école n'est PAS un identifiant de connexion : il reste à confirmer par SMS
    assert (
        await new_client().post(
            "/api/auth/login", json={"phone": "+22376112233", "password": temporary}
        )
    ).status_code == 401
    user = await users_collection.find_one({"username": "aissata.traore"})
    assert user["phone_pending"] == "+22376112233" and "phone" not in user

    student = await _first_login(login, temporary)
    r = await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    assert r.status_code == 201, r.text  # gratuit grâce à la licence

    mine = (await director.get("/api/organizations/mine")).json()
    assert mine["students"] == 3
    states = {m["name"]: m["password"] for m in mine["members"] if m["org_role"] == "student"}
    assert states == {
        "Aïssata Traoré": "ok",
        "Moussa Diarra": "temporary",
        "Awa Keita": "temporary",
    }
    assert sorted((c["name"], c["students"]) for c in mine["classrooms"]) == [
        ("Tle C1", 2),
        ("Tle C2", 1),
    ]
    classes = (await student.get("/api/classrooms/mine")).json()
    assert [c["name"] for c in classes] == ["Tle C1"]

    # Réimporter le même fichier : rien en double
    again = (
        await director.post("/api/organizations/mine/import/preview", json={"csv": CSV})
    ).json()
    assert again["summary"]["already"] == 3 and again["summary"]["create"] == 0


async def test_students_without_phone_and_reimport():
    _, director, _org, _ = await _setup()
    csv = "Prénom;Nom;Classe\nAwa;Keita;6e A\nAwa;Keita;4e B\n"  # homonymes dans deux classes
    result = (await director.post("/api/organizations/mine/import", json={"csv": csv})).json()
    assert result["created"] == 2
    logins = sorted(
        u["username"] for u in await users_collection.find({"org_role": "student"}).to_list(None)
    )
    assert logins == ["awa.keita", "awa.keita2"]
    again = (
        await director.post("/api/organizations/mine/import/preview", json={"csv": csv})
    ).json()
    assert again["summary"]["already"] == 2


async def test_temporary_password_must_be_changed_first():
    _, director, _org, ids = await _setup()
    result = (await director.post("/api/organizations/mine/import", json={"csv": CSV})).json()
    login, temporary = _credentials(result)["Moussa"]
    student = new_client()
    await student.post("/api/auth/login", json={"username": login, "password": temporary})
    # Tant que le mot de passe n'est pas changé, le reste est refusé par le serveur
    r = await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    assert r.status_code == 403 and r.json()["detail"] == "Password change required"
    assert (await student.get("/api/auth/me")).status_code == 200

    # Les pseudos publics ne servent pas d'identifiant : seuls les comptes importés se connectent ainsi
    assert (
        await new_client().post(
            "/api/auth/login", json={"username": "direction", "password": PASSWORD}
        )
    ).status_code == 401


async def test_expired_temporary_password_and_reset_by_director():
    _, director, _org, _ = await _setup()
    result = (await director.post("/api/organizations/mine/import", json={"csv": CSV})).json()
    login, temporary = _credentials(result)["Awa"]
    await users_collection.update_one(
        {"username": login}, {"$set": {"temp_password_expires_at": now() - timedelta(days=1)}}
    )
    r = await new_client().post("/api/auth/login", json={"username": login, "password": temporary})
    assert r.status_code == 403 and r.json()["detail"] == "Temporary password expired"
    mine = (await director.get("/api/organizations/mine")).json()
    member = next(m for m in mine["members"] if m["username"] == login)
    assert member["password"] == "expired"

    r = await director.post(f"/api/organizations/mine/members/{member['user_id']}/reset-password")
    assert r.status_code == 200 and r.json()["login"] == login
    await _first_login(login, r.json()["password"])
    # Un enseignant d'une autre école, ou un compte hors école : refusé
    other = next(m for m in mine["members"] if m["org_role"] == "director")
    assert (
        await director.post(f"/api/organizations/mine/members/{other['user_id']}/reset-password")
    ).status_code == 404


async def test_siblings_share_parent_invite_and_consent():
    from app.core.database import parent_contacts_collection
    from app.services.sms_service import SMS_OUTBOX

    _, director, _org, _ = await _setup()
    csv = (
        "Prénom;Nom;Classe;Téléphone du parent\n"
        "Awa;Keita;6e A;76 11 22 33\nIssa;Keita;4e B;76112233\nFanta;Sylla;6e A;66112233\n"
    )
    preview = (
        await director.post("/api/organizations/mine/import/preview", json={"csv": csv})
    ).json()
    assert preview["summary"]["parents"] == 2
    SMS_OUTBOX.clear()
    await director.post("/api/organizations/mine/import", json={"csv": csv})
    assert SMS_OUTBOX == []  # rien n'est envoyé sans l'accord de la direction
    assert (await director.get("/api/organizations/mine")).json()["parents_to_invite"] == 2

    r = (await director.post("/api/organizations/mine/parents/invite")).json()
    assert r == {"sent": 2, "failed": 0}
    keita = next(m for m in SMS_OUTBOX if m["to"] == "+22376112233")["message"]
    assert "Awa et Issa souhaitent" in keita and "leur bilan" in keita
    token = keita.rsplit("/p/o/", 1)[1]
    # Deuxième clic : plus rien à envoyer
    assert (await director.post("/api/organizations/mine/parents/invite")).json()["sent"] == 0

    public = new_client()
    assert (await public.get(f"/api/parents/link/{token}")).json()["student"] == "Awa et Issa"
    await public.post(f"/api/parents/link/{token}/confirm")
    statuses = {
        c["phone"]: c["status"] for c in await parent_contacts_collection.find().to_list(None)
    }
    assert statuses == {"+22376112233": "active", "+22366112233": "pending"}
    assert (
        await parent_contacts_collection.count_documents({"status": "active"}) == 2
    )  # les deux enfants


async def test_invalid_file_or_not_enough_seats_writes_nothing():
    _, director, _, _ = await _setup(seats=2)
    r = await director.post("/api/organizations/mine/import", json={"csv": CSV})
    assert r.status_code == 422
    assert "Pas assez de places" in r.json()["detail"]["problems"][0]
    bad = "prenom;nom;telephone\nAwa;Keita;123\n"
    r = await director.post("/api/organizations/mine/import", json={"csv": bad})
    assert r.status_code == 422
    assert await users_collection.count_documents({"org_role": "student"}) == 0


async def test_existing_account_is_attached_not_duplicated():
    _, director, _, _ = await _setup()
    existing = new_client()
    await login_with_role(existing, "awa", "student")
    csv = "prenom;nom;email\nAwa;Keita;awa@example.com\n"
    preview = (
        await director.post("/api/organizations/mine/import/preview", json={"csv": csv})
    ).json()
    assert preview["rows"][0]["action"] == "attach"
    result = (await director.post("/api/organizations/mine/import", json={"csv": csv})).json()
    assert result == {**result, "created": 0, "attached": 1}
    assert "(mot de passe actuel)" in result["credentials_csv"]


async def test_course_page_knows_when_the_licence_covers_the_course():
    """La page du cours propose l'inscription (et non l'achat) quand la licence couvre le cours."""
    _, director, org, ids = await _setup()
    url = f"/api/enrollments/licence/{ids['course']}"
    result = (await director.post("/api/organizations/mine/import", json={"csv": CSV})).json()
    student = await _first_login(*_credentials(result)["Awa"])
    assert (await student.get(url)).json() == {"covered": True}

    outsider = new_client()
    await login_with_role(outsider, "horsecole", "student")
    assert (await outsider.get(url)).json() == {"covered": False}
    assert (await new_client().get(url)).status_code == 401

    # Cours retiré de la licence, puis licence expirée : l'achat redevient nécessaire
    from bson import ObjectId

    key = {"_id": ObjectId(org["id"])}
    await organizations_collection.update_one(key, {"$set": {"course_ids": []}})
    assert (await student.get(url)).json() == {"covered": False}
    await organizations_collection.update_one(
        key,
        {"$set": {"course_ids": [ids["course"]], "licence_until": now() - timedelta(days=1)}},
    )
    assert (await student.get(url)).json() == {"covered": False}


async def test_licence_expiry_closes_access_and_payment_is_required_again():
    _, director, org, ids = await _setup()
    result = (await director.post("/api/organizations/mine/import", json={"csv": CSV})).json()
    student = await _first_login(*_credentials(result)["Awa"])
    enrollment = (await student.post("/api/enrollments/", json={"course_id": ids["course"]})).json()
    assert enrollment["id"]

    from bson import ObjectId

    await organizations_collection.update_one(
        {"_id": ObjectId(org["id"])}, {"$set": {"licence_until": now() - timedelta(days=1)}}
    )
    r = await student.post(
        f"/api/attempts/{ids['quiz']}/submit",
        params={"enrollment_id": enrollment["id"]},
        json={"answers": [{"question_id": ids["question"], "selected_answer": "4"}]},
    )
    assert r.status_code == 402  # licence terminée : l'accès au cours payant s'arrête

    other = new_client()
    await login_with_role(other, "horslicence", "student")
    assert (
        await other.post("/api/enrollments/", json={"course_id": ids["course"]})
    ).status_code == 402


async def test_teachers_and_member_removal():
    _, director, _org, _ = await _setup()
    teacher = new_client()
    await login_with_role(teacher, "enseignant", "student")
    r = await director.post(
        "/api/organizations/mine/teachers", json={"identifier": "enseignant@example.com"}
    )
    assert r.status_code == 200 and r.json()["org_role"] == "teacher"
    assert (
        await director.post(
            "/api/organizations/mine/teachers", json={"identifier": "inconnu@example.com"}
        )
    ).status_code == 404

    teacher = new_client()
    await teacher.post(
        "/api/auth/login", json={"email": "enseignant@example.com", "password": PASSWORD}
    )
    room = (await teacher.post("/api/classrooms/", json={"name": "Club maths"})).json()
    mine = (await director.get("/api/organizations/mine")).json()
    assert "Club maths" in [c["name"] for c in mine["classrooms"]]

    member = next(m for m in mine["members"] if m["username"] == "enseignant")
    assert (
        await director.delete(f"/api/organizations/mine/members/{member['user_id']}")
    ).status_code == 204
    me = next(m for m in mine["members"] if m["org_role"] == "director")
    assert (
        await director.delete(f"/api/organizations/mine/members/{me['user_id']}")
    ).status_code == 409
    assert room["id"]


async def test_other_school_account_cannot_be_taken():
    admin, _director, _, _ = await _setup()
    other = (
        await admin.post("/api/organizations/", json={"name": "Autre école", "seats": 5})
    ).json()
    r = await admin.post(
        f"/api/organizations/{other['id']}/directors", json={"identifier": "direction@example.com"}
    )
    assert r.status_code == 409
    r = await admin.put(f"/api/organizations/{other['id']}", json={"seats": 0})
    assert r.status_code == 422
