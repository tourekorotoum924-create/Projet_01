from fastapi import HTTPException, status

from app.core.database import drafts_collection, users_collection
from app.core.security import hash_password_async, revoke_user_sessions, verify_password_async
from app.schemas.user import UserCreate, UserProfileUpdate
from app.services.common import not_found, now, oid, serialize, to_list
from app.services.email_service import fire_and_forget

VALID_ROLES = {"student", "instructor", "admin"}


# Jamais renvoyés, même si un schéma de réponse venait à les oublier
_SECRET_FIELDS = ("password", "totp_secret", "totp_recovery")


def _public(user: dict) -> dict:
    """Réponse utilisateur ; complète les champs absents des anciens documents."""
    out = {k: v for k, v in serialize(user).items() if k not in _SECRET_FIELDS}
    out["two_factor_enabled"] = bool(out.pop("totp_enabled", False))
    out.setdefault("is_verified", False)
    out.setdefault("active", True)
    out.setdefault("roles", [out.get("role", "student")])
    return out


async def _get_doc(user_id: str) -> dict:
    user = await users_collection.find_one({"_id": oid(user_id, "user id")})
    if not user:
        raise not_found("User")
    return user


async def _ensure_not_last_admin(user: dict) -> None:
    """Empêche de supprimer, rétrograder ou désactiver le dernier administrateur actif."""
    if user.get("role") != "admin" or not user.get("active", True):
        return
    others = await users_collection.count_documents(
        {"role": "admin", "active": {"$ne": False}, "_id": {"$ne": user["_id"]}}
    )
    if others == 0:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Cannot remove the last active administrator",
        )


async def create_user(data: UserCreate) -> dict:
    role = data.role.value
    doc = {
        "username": data.username.strip(),
        "email": data.email.strip().lower(),
        "password": await hash_password_async(data.password),
        "role": role,
        "roles": [role],
        "active": True,
        "is_verified": False,
        "created_at": now(),
        "updated_at": None,
    }
    result = await users_collection.insert_one(doc)  # doublon -> 409 (gestionnaire global)
    doc["_id"] = result.inserted_id
    return _public(doc)


async def get_user(user_id: str) -> dict:
    return _public(await _get_doc(user_id))


async def get_user_by_email(email: str) -> dict:
    user = await users_collection.find_one({"email": email.strip().lower()})
    if not user:
        raise not_found("User")
    return _public(user)


async def get_user_by_username(username: str) -> dict:
    user = await users_collection.find_one({"username": username.strip()})
    if not user:
        raise not_found("User")
    return _public(user)


async def list_users() -> list[dict]:
    users = await to_list(users_collection.find({}).sort("created_at", -1))
    return [_public(u) for u in users]


async def update_user(user_id: str, data: UserProfileUpdate, actor: dict | None = None) -> dict:
    """Modifie son profil (ou celui d'un utilisateur, pour un administrateur).

    Changer SA propre adresse e-mail demande le mot de passe actuel. Toute nouvelle adresse doit être
    reconfirmée ; l'ancienne adresse est prévenue, et les autres sessions sont fermées.
    """
    from app.services.auth_service import (
        notify_email_changed,
        send_verification,
    )  # évite un import circulaire

    user = await _get_doc(user_id)
    changes = data.model_dump(exclude_unset=True, exclude_none=True, exclude={"current_password"})
    if "email" in changes:
        changes["email"] = changes["email"].strip().lower()
        if changes["email"] == user.get("email"):
            del changes["email"]
    if "username" in changes:
        changes["username"] = changes["username"].strip()
    if not changes:
        return _public(user)

    email_changed = "email" in changes
    is_self = actor is None or actor.get("sub") == user_id
    if email_changed:
        if is_self and not (
            data.current_password
            and await verify_password_async(data.current_password, user["password"])
        ):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Current password is required to change the e-mail address",
            )
        changes["is_verified"] = False

    changes["updated_at"] = now()
    await users_collection.update_one({"_id": user["_id"]}, {"$set": changes})  # doublon -> 409
    updated = await _get_doc(user_id)

    if email_changed:
        fire_and_forget(send_verification(updated))
        if user.get("email"):  # l'ancienne adresse est prévenue (un compte par téléphone n'en avait pas)
            fire_and_forget(
                notify_email_changed(user["email"], updated["username"], updated["email"])
            )
        await revoke_user_sessions(
            user_id, except_sid=actor.get("sid") if actor and is_self else None
        )
    return _public(updated)


async def delete_user(user_id: str) -> dict:
    user = await _get_doc(user_id)
    await _ensure_not_last_admin(user)
    await revoke_user_sessions(user_id)
    await users_collection.delete_one({"_id": user["_id"]})
    await drafts_collection.delete_many({"user_id": str(user_id)})  # les brouillons sont des données personnelles de l'élève
    return {"success": True, "message": "User deleted"}


async def activate_user(user_id: str) -> None:
    user = await _get_doc(user_id)
    await users_collection.update_one(
        {"_id": user["_id"]}, {"$set": {"active": True, "updated_at": now()}}
    )


async def deactivate_user(user_id: str) -> None:
    user = await _get_doc(user_id)
    await _ensure_not_last_admin(user)
    await users_collection.update_one(
        {"_id": user["_id"]}, {"$set": {"active": False, "updated_at": now()}}
    )
    await revoke_user_sessions(user_id)  # les sessions en cours sont coupées


async def assign_role(user_id: str, role: str) -> None:
    if role not in VALID_ROLES:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail="Invalid role"
        )
    user = await _get_doc(user_id)
    if role != "admin":
        await _ensure_not_last_admin(user)
    await users_collection.update_one(
        {"_id": user["_id"]},
        {"$set": {"role": role, "roles": [role], "updated_at": now()}},
    )
    await revoke_user_sessions(user_id)  # le nouveau rôle s'applique à la prochaine connexion
