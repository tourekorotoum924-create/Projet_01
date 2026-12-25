"""
Écoles (organisations) sous licence.

- L'administrateur de la plateforme crée l'école : nom, ville, nombre de places élèves, date de fin de licence et
  cours inclus ; il nomme un ou plusieurs directeurs (comptes existants).
- Le directeur ajoute ses enseignants (comptes existants) et importe ses élèves par fichier CSV : comptes créés avec
  un mot de passe provisoire, ou comptes existants rattachés ; classes créées d'après la colonne « classe ».
- Tant que la licence court, les membres de l'école s'inscrivent gratuitement aux cours de la licence (licence.py).

Un compte appartient à une seule école (users.organization_id, users.org_role : director | teacher | student).
"""

import re
import secrets
from datetime import timedelta

from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.core.database import (
    classroom_members_collection,
    classrooms_collection,
    courses_collection,
    organizations_collection,
    parent_contacts_collection,
    users_collection,
)
from app.core.phone import normaliser_telephone
from app.core.security import hash_password_async, revoke_user_sessions
from app.services.classroom_service import generate_code
from app.services.common import not_found, now, oid, to_list
from app.services.licence import licence_active
from app.services.parent_service import public_link
from app.services.school_import import (
    base_username,
    credentials_csv,
    parse_csv,
    temporary_password,
)
from app.services.sms_code_service import _sous_le_plafond_global
from app.services.sms_service import send_sms
from app.services.weekly_reports import invite_sms

ORG_ROLES = ("director", "teacher", "student")
TEMP_PASSWORD_DAYS = timedelta(days=30)


def _conflict(detail: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_409_CONFLICT, detail=detail)


def _login(user: dict) -> str:
    """Identifiant à donner à la personne pour se connecter."""
    if user.get("login_username"):
        return user["username"]
    return user.get("phone") or user.get("email") or user.get("username", "")


async def _get_org(org_id: str) -> dict:
    org = await organizations_collection.find_one({"_id": oid(org_id, "organization id")})
    if not org:
        raise not_found("Organization")
    return org


async def _checked_courses(course_ids: list[str]) -> list[str]:
    unique = list(dict.fromkeys(course_ids))
    if unique:
        found = await courses_collection.count_documents(
            {"_id": {"$in": [oid(c, "course id") for c in unique]}}
        )
        if found != len(unique):
            raise not_found("Course")
    return unique


async def _counts(org_id: str) -> dict:
    return {
        role: await users_collection.count_documents({"organization_id": org_id, "org_role": role})
        for role in ORG_ROLES
    }


async def _org_out(org: dict) -> dict:
    org_id = str(org["_id"])
    counts = await _counts(org_id)
    courses = await to_list(
        courses_collection.find(
            {"_id": {"$in": [oid(c) for c in org.get("course_ids", [])]}}, {"title": 1}
        )
    )
    return {
        "id": org_id,
        "name": org["name"],
        "city": org.get("city", ""),
        "seats": org["seats"],
        "licence_until": org.get("licence_until"),
        "licence_active": licence_active(org),
        "courses": [{"id": str(c["_id"]), "title": c["title"]} for c in courses],
        "students": counts["student"],
        "teachers": counts["teacher"],
        "directors": counts["director"],
        "created_at": org["created_at"],
    }


def _password_state(user: dict) -> str:
    """temporary : n'a pas encore choisi son mot de passe ; expired : provisoire expiré ; ok."""
    if not user.get("must_change_password"):
        return "ok"
    expires = user.get("temp_password_expires_at")
    return "expired" if expires and expires < now() else "temporary"


# --- Administration de la plateforme ------------------------------------------------------------


async def create_organization(data: dict) -> dict:
    doc = {
        "name": data["name"],
        "city": data.get("city", ""),
        "seats": data["seats"],
        "licence_until": data.get("licence_until"),
        "course_ids": await _checked_courses(data.get("course_ids", [])),
        "created_at": now(),
    }
    result = await organizations_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return await _org_out(doc)


async def list_organizations() -> list[dict]:
    orgs = await to_list(organizations_collection.find().sort("name", 1))
    return [await _org_out(o) for o in orgs]


async def update_organization(org_id: str, changes: dict) -> dict:
    org = await _get_org(org_id)
    if "course_ids" in changes:
        changes["course_ids"] = await _checked_courses(changes["course_ids"])
    if "seats" in changes and changes["seats"] < (await _counts(org_id))["student"]:
        raise _conflict("Moins de places que d'élèves déjà inscrits dans l'école")
    if changes:
        await organizations_collection.update_one({"_id": org["_id"]}, {"$set": changes})
    return await _org_out(await _get_org(org_id))


async def _find_account(identifier: str) -> dict:
    """Compte existant d'après son e-mail ou son téléphone (vérifié)."""
    identifier = identifier.strip()
    if "@" in identifier:
        user = await users_collection.find_one({"email": identifier.lower()})
    else:
        try:
            user = await users_collection.find_one({"phone": normaliser_telephone(identifier)})
        except ValueError as exc:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=str(exc)
            ) from exc
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Aucun compte avec cet identifiant : la personne doit d'abord s'inscrire.",
        )
    return user


async def _attach_staff(org_id: str, identifier: str, org_role: str) -> dict:
    """Directeur ou enseignant : le compte reçoit le rôle de formateur (s'il ne l'a pas déjà)."""
    user = await _find_account(identifier)
    current = user.get("organization_id")
    if current and current != org_id:
        raise _conflict("Ce compte appartient déjà à une autre école")
    changes: dict = {"organization_id": org_id, "org_role": org_role, "updated_at": now()}
    if user.get("role", "student") == "student":
        changes.update({"role": "instructor", "roles": ["instructor"]})
    await users_collection.update_one({"_id": user["_id"]}, {"$set": changes})
    if "role" in changes:
        await revoke_user_sessions(str(user["_id"]))  # nouveau rôle : la personne se reconnecte
    return {"user_id": str(user["_id"]), "username": user["username"], "org_role": org_role}


async def add_director(org_id: str, identifier: str) -> dict:
    await _get_org(org_id)
    return await _attach_staff(org_id, identifier, "director")


# --- Directeur ---------------------------------------------------------------------------------


async def my_organization_id(viewer: dict) -> str:
    """L'école dont la personne connectée est directrice (403 sinon)."""
    user = await users_collection.find_one(
        {"_id": oid(viewer["sub"])}, {"organization_id": 1, "org_role": 1}
    )
    if not user or user.get("org_role") != "director" or not user.get("organization_id"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="Réservé à la direction d'une école"
        )
    return user["organization_id"]


async def overview(org_id: str) -> dict:
    org = await _get_org(org_id)
    out = await _org_out(org)
    members = await to_list(
        users_collection.find(
            {"organization_id": org_id},
            {
                "username": 1,
                "email": 1,
                "phone": 1,
                "org_role": 1,
                "first_name": 1,
                "last_name": 1,
                "login_username": 1,
                "must_change_password": 1,
                "temp_password_expires_at": 1,
            },
        ).sort("username", 1)
    )
    contacts = await to_list(
        parent_contacts_collection.find(
            {"user_id": {"$in": [str(m["_id"]) for m in members]}},
            {"user_id": 1, "status": 1, "phone": 1, "invited_at": 1},
        )
    )
    parents = {
        c["user_id"]: (
            "not_invited" if c["status"] == "pending" and not c.get("invited_at") else c["status"]
        )
        for c in contacts
    }
    rooms = await to_list(classrooms_collection.find({"organization_id": org_id}).sort("name", 1))
    teacher_names = {str(m["_id"]): m["username"] for m in members}
    out["members"] = [
        {
            "user_id": str(m["_id"]),
            "username": m["username"],
            "name": " ".join(x for x in (m.get("first_name"), m.get("last_name")) if x),
            "login": _login(m),
            "org_role": m.get("org_role", "student"),
            "password": _password_state(m),
            "parent": parents.get(str(m["_id"])),
        }
        for m in members
    ]
    out["parents_to_invite"] = len(
        {c["phone"] for c in contacts if c["status"] == "pending" and not c.get("invited_at")}
    )
    out["classrooms"] = [
        {
            "id": str(r["_id"]),
            "name": r["name"],
            "teacher": teacher_names.get(r["teacher_id"], ""),
            "students": await classroom_members_collection.count_documents(
                {"classroom_id": str(r["_id"])}
            ),
        }
        for r in rooms
    ]
    return out


async def add_teacher(org_id: str, identifier: str) -> dict:
    return await _attach_staff(org_id, identifier, "teacher")


async def remove_member(org_id: str, user_id: str, viewer: dict) -> None:
    if user_id == str(viewer["sub"]):
        raise _conflict("Vous ne pouvez pas vous retirer vous-même de l'école")
    user = await users_collection.find_one(
        {"_id": oid(user_id, "user id"), "organization_id": org_id}
    )
    if not user:
        raise not_found("Member")
    # Le compte reste (résultats, inscriptions payées) ; il perd seulement l'accès par la licence
    await users_collection.update_one(
        {"_id": user["_id"]},
        {"$unset": {"organization_id": "", "org_role": ""}, "$set": {"updated_at": now()}},
    )
    rooms = [
        str(r["_id"])
        for r in await to_list(classrooms_collection.find({"organization_id": org_id}, {"_id": 1}))
    ]
    await classroom_members_collection.delete_many(
        {"classroom_id": {"$in": rooms}, "user_id": user_id}
    )


# --- Import CSV ------------------------------------------------------------------------------


def _identity_query(row: dict) -> list[dict]:
    return [{k: row[k]} for k in ("phone", "email") if row.get(k)]


def _same_person(first_name: str, last_name: str, classroom: str) -> dict:
    """Élève déjà importé sans téléphone ni e-mail : retrouvé par nom, prénom et classe dans l'école."""

    def exact(text: str) -> dict:
        return {"$regex": f"^{re.escape(text.strip())}$", "$options": "i"}

    query = {"first_name": exact(first_name), "last_name": exact(last_name)}
    if classroom:
        query["import_classroom"] = exact(classroom)
    return query


async def preview_import(org_id: str, text: str) -> dict:
    """Contrôle complet sans rien écrire : lignes en erreur, comptes existants rattachés, places restantes."""
    org = await _get_org(org_id)
    rows, problems = parse_csv(text)
    for row in rows:
        if row["errors"]:
            continue
        row["action"] = "create"
        query = _identity_query(row)
        existing = await users_collection.find_one({"$or": query}) if query else None
        if not existing:
            existing = await users_collection.find_one(
                {
                    "organization_id": org_id,
                    **_same_person(row["first_name"], row["last_name"], row["classroom"]),
                }
            )
        if existing:
            if existing.get("organization_id") and existing["organization_id"] != org_id:
                row["errors"].append("compte déjà inscrit dans une autre école")
            elif existing.get("organization_id") == org_id:
                row["action"] = "already"
            else:
                row["action"] = "attach"
            row["existing_username"] = existing["username"]
            row["existing_id"] = str(existing["_id"])

    new_students = sum(1 for r in rows if not r["errors"] and r["action"] in ("create", "attach"))
    used = (await _counts(org_id))["student"]
    if used + new_students > org["seats"]:
        problems.append(
            f"Pas assez de places : {used} élève(s) déjà inscrit(s), {new_students} à ajouter, "
            f"{org['seats']} places dans la licence."
        )
    ok = [r for r in rows if not r["errors"]]
    return {
        "rows": rows,
        "problems": problems,
        "valid": not problems and bool(rows) and len(ok) == len(rows),
        "summary": {
            "create": sum(1 for r in ok if r["action"] == "create"),
            "attach": sum(1 for r in ok if r["action"] == "attach"),
            "already": sum(1 for r in ok if r["action"] == "already"),
            "errors": len(rows) - len(ok),
            "seats_left": org["seats"] - used,
            "parents": len({r["parent_phone"] for r in ok if r.get("parent_phone")}),
        },
    }


async def _unique_username(first_name: str, last_name: str) -> str:
    base = base_username(first_name, last_name)
    candidate, n = base, 1
    while await users_collection.find_one({"username": candidate}, {"_id": 1}):
        n += 1
        candidate = f"{base}{n}"
    return candidate


async def _classroom_for(org_id: str, name: str, teacher_id: str, cache: dict) -> str | None:
    if not name:
        return None
    if name in cache:
        return cache[name]
    room = await classrooms_collection.find_one({"organization_id": org_id, "name": name})
    if not room:
        current = now()
        doc = {
            "name": name,
            "description": "",
            "teacher_id": teacher_id,
            "course_ids": (await _get_org(org_id)).get("course_ids", []),
            "organization_id": org_id,
            "archived": False,
            "created_at": current,
            "updated_at": current,
        }
        for _ in range(5):
            doc["join_code"] = generate_code()
            try:
                room_id = (await classrooms_collection.insert_one(doc)).inserted_id
                break
            except DuplicateKeyError:
                doc.pop("_id", None)
        else:
            raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Réessayez")
        room = {"_id": room_id}
    cache[name] = str(room["_id"])
    return cache[name]


async def _parent_contact(user_id: str, phone: str | None) -> None:
    """Numéro du parent fourni par l'école : contact « en attente » ; l'invitation part quand la direction le
    décide (send_parent_invites), et rien n'est envoyé chaque semaine tant que le parent n'a pas accepté."""
    if not phone or await parent_contacts_collection.find_one({"user_id": user_id}, {"_id": 1}):
        return
    await parent_contacts_collection.insert_one(
        {
            "user_id": user_id,
            "phone": phone,
            "status": "pending",
            "token": secrets.token_urlsafe(12),
            "created_at": now(),
            "invited_at": None,
            "confirmed_at": None,
            "last_report_at": None,
            "source": "school",
        }
    )


async def _new_temporary_password(user_id) -> str:
    password = temporary_password()
    await users_collection.update_one(
        {"_id": user_id},
        {
            "$set": {
                "password": await hash_password_async(password),
                "must_change_password": True,
                "temp_password_expires_at": now() + TEMP_PASSWORD_DAYS,
                "updated_at": now(),
            }
        },
    )
    return password


async def commit_import(org_id: str, text: str, viewer: dict) -> dict:
    """Importe seulement si TOUT le fichier est valide (sinon rien n'est écrit : le directeur corrige et relance)."""
    preview = await preview_import(org_id, text)
    if not preview["valid"]:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=preview)

    rooms: dict[str, str] = {}
    created, attached, credentials = 0, 0, []
    for row in preview["rows"]:
        if row["action"] == "create":
            user = {
                "username": await _unique_username(row["first_name"], row["last_name"]),
                "login_username": True,  # se connecte avec son identifiant
                "first_name": row["first_name"],
                "last_name": row["last_name"],
                "import_classroom": row["classroom"],
                "password": "",
                "role": "student",
                "roles": ["student"],
                "active": True,
                "is_verified": bool(row["email"]),  # l'école fournit l'adresse
                "organization_id": org_id,
                "org_role": "student",
                "imported_at": now(),
                "imported_by": str(viewer["sub"]),
                "created_at": now(),
                "updated_at": None,
            }
            if row["phone"]:
                # Numéro personnel de l'élève : en attente, il le confirmera lui-même par code SMS
                user["phone_pending"] = row["phone"]
            if row["email"]:
                user["email"] = row["email"]
            inserted = await users_collection.insert_one(user)
            password = await _new_temporary_password(inserted.inserted_id)
            user_id = str(inserted.inserted_id)
            created += 1
            credentials.append({**row, "login": user["username"], "password": password})
        else:
            existing = await users_collection.find_one({"_id": oid(row["existing_id"])})
            user_id = row["existing_id"]
            if row["action"] == "attach":
                await users_collection.update_one(
                    {"_id": existing["_id"]},
                    {
                        "$set": {
                            "organization_id": org_id,
                            "org_role": "student",
                            "updated_at": now(),
                        }
                    },
                )
                attached += 1
            credentials.append(
                {**row, "login": _login(existing), "password": "(mot de passe actuel)"}
            )

        await _parent_contact(user_id, row.get("parent_phone"))
        room_id = await _classroom_for(org_id, row["classroom"], str(viewer["sub"]), rooms)
        if room_id:
            try:
                await classroom_members_collection.insert_one(
                    {"classroom_id": room_id, "user_id": user_id, "joined_at": now()}
                )
            except DuplicateKeyError:
                pass
    return {
        "created": created,
        "attached": attached,
        "classrooms": len(rooms),
        "credentials_csv": credentials_csv(credentials),
    }


async def reset_student_password(org_id: str, user_id: str) -> dict:
    """Fiche perdue ou mot de passe provisoire expiré : nouveau mot de passe provisoire (30 jours)."""
    user = await users_collection.find_one(
        {"_id": oid(user_id, "user id"), "organization_id": org_id, "org_role": "student"}
    )
    if not user:
        raise not_found("Student")
    password = await _new_temporary_password(user["_id"])
    await revoke_user_sessions(user_id)
    return {"login": _login(user), "password": password}


async def send_parent_invites(org_id: str) -> dict:
    """Invitations aux parents fournis par l'import : un SMS par numéro (fratrie comprise), une seule fois."""
    students = [
        u
        for u in await to_list(
            users_collection.find(
                {"organization_id": org_id, "org_role": "student"}, {"username": 1, "first_name": 1}
            )
        )
    ]
    names = {str(u["_id"]): u.get("first_name") or u["username"] for u in students}
    contacts = await to_list(
        parent_contacts_collection.find(
            {"user_id": {"$in": list(names)}, "status": "pending", "invited_at": None}
        )
    )
    by_phone: dict[str, list[dict]] = {}
    for c in contacts:
        by_phone.setdefault(c["phone"], []).append(c)
    sent = failed = 0
    for phone, group in by_phone.items():
        if not await _sous_le_plafond_global():
            failed += len(by_phone) - sent - failed
            break
        children = [names[c["user_id"]] for c in group]
        message = invite_sms(
            _join_names(children), public_link("o", group[0]["token"]), plural=len(children) > 1
        )
        if await send_sms(phone, message):
            await parent_contacts_collection.update_many(
                {"_id": {"$in": [c["_id"] for c in group]}}, {"$set": {"invited_at": now()}}
            )
            sent += 1
        else:
            failed += 1
    return {"sent": sent, "failed": failed}


def _join_names(names: list[str]) -> str:
    """« Awa », « Awa et Issa », « Awa, Issa et Fanta »."""
    return names[0] if len(names) == 1 else ", ".join(names[:-1]) + " et " + names[-1]
