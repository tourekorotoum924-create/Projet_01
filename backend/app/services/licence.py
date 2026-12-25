"""Licence d'école : les élèves d'un établissement sous licence accèdent aux cours de la licence sans les payer.

Module minimal (base de données seulement) : utilisé par les inscriptions sans créer d'import circulaire.
"""

from app.core.database import organizations_collection, users_collection
from app.services.common import now, oid


def licence_active(org: dict | None) -> bool:
    until = (org or {}).get("licence_until")
    return bool(until and until > now())


async def licence_covers(user_id: str, course_id: str) -> bool:
    """Vrai si l'utilisateur appartient à un établissement dont la licence, en cours, inclut ce cours."""
    user = await users_collection.find_one({"_id": oid(user_id)}, {"organization_id": 1})
    org_id = (user or {}).get("organization_id")
    if not org_id:
        return False
    org = await organizations_collection.find_one(
        {"_id": oid(org_id)}, {"licence_until": 1, "course_ids": 1}
    )
    return licence_active(org) and course_id in (org or {}).get("course_ids", [])
