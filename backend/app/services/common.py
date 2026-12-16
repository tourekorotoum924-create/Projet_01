from datetime import UTC, datetime

from bson import ObjectId
from fastapi import HTTPException, status


def now() -> datetime:
    """Heure UTC tronquée à la milliseconde.

    MongoDB (BSON) ne stocke les dates qu'à la milliseconde : sans troncature, une date
    renvoyée juste après l'insertion différerait de la même date relue en base.
    """
    current = datetime.now(UTC)
    return current.replace(microsecond=current.microsecond - current.microsecond % 1000)


def oid(value: str, label: str = "identifier") -> ObjectId:
    """Convertit un identifiant texte en ObjectId ; 400 si le format est invalide."""
    if not ObjectId.is_valid(str(value)):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Invalid {label}")
    return ObjectId(str(value))


def serialize(doc: dict | None, hide: tuple[str, ...] = ("password",)) -> dict | None:
    """_id -> id, ObjectId -> str, et jamais de mot de passe dans une réponse."""
    if doc is None:
        return None
    out: dict = {}
    for key, value in doc.items():
        if key in hide:
            continue
        out["id" if key == "_id" else key] = str(value) if isinstance(value, ObjectId) else value
    return out


async def to_list(cursor) -> list[dict]:
    return await cursor.to_list(None)


def not_found(what: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"{what} not found")
