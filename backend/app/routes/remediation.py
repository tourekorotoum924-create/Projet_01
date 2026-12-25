from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field

from app.core.permissions import get_current_user_id
from app.core.rate_limit import rate_limit
from app.services import remediation_service

router = APIRouter(prefix="/remediation", tags=["Remediation"])

# Parcours de l'élève connecté uniquement : chaque route ne lit que ses propres tentatives.


class PracticeAnswer(BaseModel):
    question_id: str = Field(min_length=1, max_length=40)
    answer: str = Field(max_length=500)


@router.get("/")
async def overview(user_id: str = Depends(get_current_user_id)):
    """Chapitres à retravailler (avec leur parcours) et chapitres consolidés récemment."""
    return await remediation_service.overview(user_id)


@router.get("/{chapter_id}")
async def chapter(chapter_id: str, user_id: str = Depends(get_current_user_id)):
    return await remediation_service.chapter_detail(user_id, chapter_id)


@router.post("/{chapter_id}/steps/{step}")
async def mark_step(chapter_id: str, step: str, user_id: str = Depends(get_current_user_id)):
    """L'élève a relu la leçon (step=lesson) ou ouvert le tutoriel (step=tutorial)."""
    return await remediation_service.mark_step(user_id, chapter_id, step)


@router.post(
    "/{chapter_id}/practice",
    dependencies=[Depends(rate_limit("remediation_practice", 300, 3600))],
)
async def practice(
    chapter_id: str, data: PracticeAnswer, user_id: str = Depends(get_current_user_id)
):
    return await remediation_service.check_practice(
        user_id, chapter_id, data.question_id, data.answer
    )
