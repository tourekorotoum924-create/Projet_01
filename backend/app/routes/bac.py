from fastapi import APIRouter, Depends, Response, status
from pydantic import BaseModel, Field

from app.core.permissions import get_current_user_payload
from app.core.rate_limit import read_content
from app.services import bac_service

router = APIRouter(prefix="/bac", tags=["Bac"])


# Liste des sujets (sans énoncés), accès de l'élève et cours à acheter pour débloquer la banque
@router.get("/subjects")
async def overview(payload: dict = Depends(get_current_user_payload)) -> dict:
    return await bac_service.bank_overview(payload)


# Énoncé, indices, réponses et corrigé d'un sujet : réservés aux ayants droit, comptés dans la limite
# de lecture du contenu comme les leçons
@router.get("/subjects/{subject_id}")
async def subject(subject_id: str, payload: dict = Depends(read_content)) -> dict:
    return await bac_service.read_subject(subject_id, payload)


@router.get("/subjects/{subject_id}/exam")
async def current_exam(subject_id: str, payload: dict = Depends(get_current_user_payload)) -> dict:
    return {"exam": await bac_service.current_exam(subject_id, payload)}


@router.post("/subjects/{subject_id}/exam")
async def start_exam(subject_id: str, payload: dict = Depends(get_current_user_payload)) -> dict:
    return await bac_service.start_exam(subject_id, payload)


@router.post("/subjects/{subject_id}/exam/end")
async def end_exam(subject_id: str, payload: dict = Depends(get_current_user_payload)) -> dict:
    return await bac_service.end_exam(subject_id, payload)


class QuestionScore(BaseModel):
    # question « partie.numéro » (ex. « 2.A.1 ») : une valeur, pas une clé, pour échapper à la conversion
    # automatique des clés camelCase/snake_case entre le site et l'API
    question: str = Field(min_length=3, max_length=20)
    points: float


class ExamScores(BaseModel):
    scores: list[QuestionScore] = Field(default_factory=list, max_length=80)


@router.post("/subjects/{subject_id}/exam/finish")
async def finish_exam(
    subject_id: str, body: ExamScores, payload: dict = Depends(get_current_user_payload)
) -> dict:
    scores = {s.question: s.points for s in body.scores}
    return await bac_service.finish_exam(subject_id, scores, payload)


@router.delete("/subjects/{subject_id}/exam", status_code=status.HTTP_204_NO_CONTENT)
async def abandon_exam(
    subject_id: str, payload: dict = Depends(get_current_user_payload)
) -> Response:
    await bac_service.abandon_exam(subject_id, payload)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
