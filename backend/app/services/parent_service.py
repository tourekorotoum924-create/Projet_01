"""Contact du parent d'un élève, pour le bilan hebdomadaire par SMS.

L'élève saisit le numéro ; le parent reçoit un SMS avec un lien pour accepter. Rien n'est envoyé chaque
semaine tant qu'il n'a pas accepté, et chaque bilan contient un lien d'arrêt. Un seul parent par élève.
"""

import secrets

from fastapi import HTTPException, status
from redis.exceptions import RedisError

from app.core.config import settings
from app.core.database import parent_contacts_collection, users_collection
from app.core.phone import masquer_telephone, normaliser_telephone
from app.core.redis import redis_client
from app.services.common import now, oid, to_list
from app.services.sms_code_service import _sous_le_plafond_global, reserver_envoi
from app.services.sms_service import send_sms
from app.services.weekly_reports import invite_sms

INVITES_PER_DAY = 3  # par élève : un numéro mal tapé se corrige, sans servir à harceler un numéro


def public_link(kind: str, token: str) -> str:
    """Liens courts pour tenir dans un SMS : /p/o/<jeton> (accepter), /p/s/<jeton> (arrêter)."""
    return f"{settings.PUBLIC_URL.rstrip('/')}/p/{kind}/{token}"


def _out(doc: dict | None) -> dict | None:
    if not doc:
        return None
    return {
        "phone": masquer_telephone(doc["phone"]),
        "status": doc["status"],
        "invited_at": doc.get("invited_at"),
        "confirmed_at": doc.get("confirmed_at"),
        "last_report_at": doc.get("last_report_at"),
    }


async def get_contact(user_id: str) -> dict | None:
    return _out(await parent_contacts_collection.find_one({"user_id": user_id}))


async def _student_name(user_id: str) -> str:
    user = await users_collection.find_one({"_id": oid(user_id)}, {"username": 1, "first_name": 1})
    return (user or {}).get("first_name") or (user or {}).get("username", "Votre enfant")


async def _family_names(doc: dict) -> str:
    """Prénoms des enfants qui ont invité ce numéro (« Awa et Issa ») : un parent, une seule page."""
    siblings = await to_list(
        parent_contacts_collection.find(
            {"phone": doc["phone"], "status": {"$ne": "stopped"}, "invited_at": {"$ne": None}},
            {"user_id": 1},
        )
    )
    ids = list(dict.fromkeys([doc["user_id"], *(c["user_id"] for c in siblings)]))
    names = [await _student_name(i) for i in ids]
    return names[0] if len(names) == 1 else ", ".join(names[:-1]) + " et " + names[-1]


async def _invite_quota(user_id: str) -> None:
    key = f"parents:invites:{user_id}"
    try:
        async with redis_client.pipeline(transaction=True) as pipe:
            pipe.incr(key)
            pipe.expire(key, 86400)
            count, _ = await pipe.execute()
    except RedisError:
        return  # Redis absent : les limites par numéro de reserver_envoi s'appliquent quand même
    if count > INVITES_PER_DAY:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Trop d'invitations envoyées aujourd'hui. Réessaie demain.",
        )


async def _send_invite(user_id: str, doc: dict) -> bool:
    await _invite_quota(user_id)
    await reserver_envoi(doc["phone"])
    if not await _sous_le_plafond_global():
        return False
    message = invite_sms(await _student_name(user_id), public_link("o", doc["token"]))
    sent = await send_sms(doc["phone"], message)
    if sent:
        await parent_contacts_collection.update_one(
            {"_id": doc["_id"]}, {"$set": {"invited_at": now()}}
        )
    return sent


async def set_contact(user_id: str, raw_phone: str) -> dict:
    try:
        phone = normaliser_telephone(raw_phone)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=str(exc)
        ) from exc

    current = await parent_contacts_collection.find_one({"user_id": user_id})
    if current and current["phone"] == phone and current["status"] == "active":
        return {**_out(current), "sent": False}
    me = await users_collection.find_one({"_id": oid(user_id)}, {"phone": 1})
    if me and me.get("phone") == phone:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail="Indique le numéro d'un parent, pas le tien.",
        )

    doc = {
        "user_id": user_id,
        "phone": phone,
        "status": "pending",
        "token": secrets.token_urlsafe(12),  # un nouveau numéro invalide les anciens liens
        "created_at": now(),
        "invited_at": None,
        "confirmed_at": None,
        "last_report_at": None,
    }
    await parent_contacts_collection.update_one({"user_id": user_id}, {"$set": doc}, upsert=True)
    doc = await parent_contacts_collection.find_one({"user_id": user_id})
    sent = await _send_invite(user_id, doc)
    return {**_out(doc), "sent": sent}


async def resend_invite(user_id: str) -> dict:
    doc = await parent_contacts_collection.find_one({"user_id": user_id})
    if not doc or doc["status"] != "pending":
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Aucune invitation en attente"
        )
    return {**_out(doc), "sent": await _send_invite(user_id, doc)}


async def remove_contact(user_id: str) -> None:
    await parent_contacts_collection.delete_one({"user_id": user_id})


# --- Pages publiques du parent (lien reçu par SMS, sans compte) --------------------------------


async def _by_token(token: str) -> dict:
    doc = await parent_contacts_collection.find_one({"token": token}) if len(token) <= 40 else None
    if not doc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lien invalide ou expiré")
    return doc


async def public_info(token: str) -> dict:
    """Le prénom de l'élève et l'état de l'abonnement : rien d'autre n'est montré sans compte."""
    doc = await _by_token(token)
    return {"student": await _family_names(doc), "status": doc["status"]}


async def confirm(token: str) -> dict:
    """Le parent accepte : vaut pour tous ses enfants qui l'ont invité avec ce numéro (fratrie)."""
    doc = await _by_token(token)
    if doc["status"] != "active":
        await parent_contacts_collection.update_one(
            {"_id": doc["_id"]}, {"$set": {"status": "active", "confirmed_at": now()}}
        )
    await parent_contacts_collection.update_many(
        {"phone": doc["phone"], "status": "pending", "invited_at": {"$ne": None}},
        {"$set": {"status": "active", "confirmed_at": now()}},
    )
    return {"student": await _family_names(doc), "status": "active"}


async def stop(token: str) -> dict:
    doc = await _by_token(token)
    await parent_contacts_collection.update_one(
        {"_id": doc["_id"]}, {"$set": {"status": "stopped", "stopped_at": now()}}
    )
    return {"student": await _student_name(doc["user_id"]), "status": "stopped"}
