import secrets

from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.core.database import certificates_collection, courses_collection, users_collection
from app.services.common import not_found, now, oid, serialize, to_list


def _new_number() -> str:
    return f"SM-{now().year}-{secrets.token_hex(4).upper()}"


async def issue_certificate(user_id: str, course_id: str) -> dict:
    """Idempotent : une seule attestation par (utilisateur, cours)."""
    existing = await certificates_collection.find_one({"user_id": user_id, "course_id": course_id})
    if existing:
        return serialize(existing)

    for _ in range(5):
        doc = {
            "user_id": user_id,
            "course_id": course_id,
            "certificate_number": _new_number(),
            "issued_at": now(),
        }
        try:
            result = await certificates_collection.insert_one(doc)
        except DuplicateKeyError:
            # Numéro déjà pris, ou attestation créée entre-temps par une autre requête
            existing = await certificates_collection.find_one(
                {"user_id": user_id, "course_id": course_id}
            )
            if existing:
                return serialize(existing)
            continue
        doc["_id"] = result.inserted_id
        return serialize(doc)

    raise HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail="Could not generate a certificate number",
    )


async def _with_details(certificates: list[dict]) -> list[dict]:
    """Ajoute le titre du cours et le nom du titulaire (deux requêtes, quel que soit le nombre)."""
    course_ids = [oid(i) for i in {c["course_id"] for c in certificates}]
    user_ids = [oid(i) for i in {c["user_id"] for c in certificates}]
    courses = await to_list(courses_collection.find({"_id": {"$in": course_ids}}, {"title": 1}))
    users = await to_list(users_collection.find({"_id": {"$in": user_ids}}, {"full_name": 1}))
    titles = {str(c["_id"]): c.get("title") for c in courses}
    names = {str(u["_id"]): u.get("full_name") for u in users}
    return [
        {
            **serialize(c),
            "course_title": titles.get(c["course_id"]),
            "holder_name": names.get(c["user_id"]),
        }
        for c in certificates
    ]


async def get_holder_name(user_id: str) -> dict:
    user = await users_collection.find_one(
        {"_id": oid(user_id)}, {"full_name": 1, "first_name": 1, "last_name": 1}
    )
    if not user:
        raise not_found("User")
    suggestion = " ".join(x for x in (user.get("first_name"), user.get("last_name")) if x)
    return {"full_name": user.get("full_name"), "suggestion": suggestion or None}


async def set_holder_name(user_id: str, full_name: str) -> dict:
    """L'élève donne son nom une seule fois. Le filtre rend l'opération atomique : deux envois
    simultanés ne peuvent pas s'écraser."""
    if not await certificates_collection.find_one({"user_id": user_id}, {"_id": 1}):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="No certificate for this account"
        )
    result = await users_collection.update_one(
        {"_id": oid(user_id), "full_name": None},  # None : champ absent ou vide
        {"$set": {"full_name": full_name, "updated_at": now()}},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Full name already set")
    return await get_holder_name(user_id)


async def admin_set_holder_name(user_id: str, full_name: str) -> dict:
    """Correction par l'administration (faute de frappe signalée par l'élève)."""
    await users_collection.update_one(
        {"_id": oid(user_id, "user id")}, {"$set": {"full_name": full_name, "updated_at": now()}}
    )
    return await get_holder_name(user_id)


async def get_certificate(certificate_id: str) -> dict:
    certificate = await certificates_collection.find_one(
        {"_id": oid(certificate_id, "certificate id")}
    )
    if not certificate:
        raise not_found("Certificate")
    return (await _with_details([certificate]))[0]


async def list_user_certificates(user_id: str) -> list[dict]:
    cursor = certificates_collection.find({"user_id": user_id}).sort("issued_at", -1)
    return await _with_details(await to_list(cursor))


async def verify_certificate(number: str) -> dict:
    """Vérification publique : n'expose que le strict nécessaire."""
    certificate = await certificates_collection.find_one(
        {"certificate_number": number.strip().upper()}
    )
    if not certificate:
        raise not_found("Certificate")

    course = await courses_collection.find_one({"_id": oid(certificate["course_id"])})
    user = await users_collection.find_one({"_id": oid(certificate["user_id"])})
    return {
        "valid": True,
        "certificate_number": certificate["certificate_number"],
        "course_title": course["title"] if course else None,
        "holder": (user.get("full_name") or user["username"]) if user else None,
        "issued_at": certificate["issued_at"],
    }
