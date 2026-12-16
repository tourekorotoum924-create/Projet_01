from datetime import datetime

from pydantic import field_validator

from app.schemas.base import BaseSchema
from app.services.site_rules import check_http_url


def _video_url(value: str | None) -> str | None:
    """Vidéo : adresse https uniquement (jamais javascript:, data: ; http est bloqué par la CSP)."""
    if value is None or not value.strip():
        return None
    value = check_http_url(value)
    if not value.startswith("https://"):
        raise ValueError("La vidéo doit être une adresse https://")
    return value


class LessonCreate(BaseSchema):
    module_id: str
    title: str
    content: str
    video_url: str | None = None
    duration: int = 0

    @field_validator("video_url")
    @classmethod
    def _check_video(cls, v: str | None) -> str | None:
        return _video_url(v)


class LessonUpdate(BaseSchema):
    title: str | None = None
    content: str | None = None
    # None explicite = retirer la vidéo ; champ absent = ne pas toucher
    video_url: str | None = None
    duration: int | None = None

    @field_validator("video_url")
    @classmethod
    def _check_video(cls, v: str | None) -> str | None:
        return _video_url(v)


class LessonResponse(BaseSchema):
    id: str
    module_id: str
    title: str
    content: str
    video_url: str | None
    duration: int
    created_at: datetime


# Liste d'un module : sans contenu ni vidéo (réservés aux inscrits)
class LessonSummary(BaseSchema):
    id: str
    module_id: str
    title: str
    duration: int
    created_at: datetime
