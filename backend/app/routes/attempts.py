import logging

from fastapi import APIRouter, Depends

from app.core.permissions import ensure_owner_or_admin, get_current_user_id
from app.core.security import get_current_user_payload
from app.schemas.quiz_attempt import (
    QuizAttemptResponse,
    QuizAttemptStartResponse,
    QuizStatusResponse,
    QuizSubmit,
)
from app.services.draft_service import snapshot_drafts
from app.services.enrollment_service import get_enrollment
from app.services.quiz_grading_service import grade_quiz, quiz_status, start_attempt

router = APIRouter(prefix="/attempts", tags=["Quiz Attempts"])
logger = logging.getLogger(__name__)


# État de l'élève sur ce quiz (tentatives, dernier score, entraînement à faire) : ne modifie rien
@router.get("/{quiz_id}/status", response_model=QuizStatusResponse)
async def status_of_quiz(
    quiz_id: str,
    enrollment_id: str,
    user_id: str = Depends(get_current_user_id),
    token: dict = Depends(get_current_user_payload),
):
    ensure_owner_or_admin(await get_enrollment(enrollment_id), token)
    return await quiz_status(user_id=user_id, quiz_id=quiz_id, enrollment_id=enrollment_id)


# Quiz chronométré : à appeler avant de répondre. L'heure limite est fixée par le serveur.
@router.post("/{quiz_id}/start", response_model=QuizAttemptStartResponse)
async def start_quiz(
    quiz_id: str,
    enrollment_id: str,
    user_id: str = Depends(get_current_user_id),
    token: dict = Depends(get_current_user_payload),
):
    ensure_owner_or_admin(await get_enrollment(enrollment_id), token)
    return await start_attempt(user_id=user_id, quiz_id=quiz_id, enrollment_id=enrollment_id)


# L'utilisateur vient du token ; l'inscription doit lui appartenir.
@router.post("/{quiz_id}/submit", response_model=QuizAttemptResponse)
async def submit_quiz(
    quiz_id: str,
    payload: QuizSubmit,
    enrollment_id: str,
    user_id: str = Depends(get_current_user_id),
    token: dict = Depends(get_current_user_payload),
):
    ensure_owner_or_admin(await get_enrollment(enrollment_id), token)

    result = await grade_quiz(
        user_id=user_id,
        quiz_id=quiz_id,
        enrollment_id=enrollment_id,
        submitted_answers=[answer.model_dump() for answer in payload.answers],
    )

    # La démarche de l'élève est figée avec ses réponses, pour l'enseignant.
    # Un échec ici ne doit jamais faire perdre la note : on le journalise seulement.
    try:
        await snapshot_drafts(user_id, quiz_id, result["id"])
    except Exception:
        logger.exception("Brouillons non figés pour la tentative %s", result["id"])

    return result
