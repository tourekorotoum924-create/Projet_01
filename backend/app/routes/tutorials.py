from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field

from app.core.permissions import get_current_user_id
from app.core.rate_limit import read_content
from app.services.guided_progress_service import chapter_progress, save_progress
from app.services.guided_service import get_guide

router = APIRouter(prefix="/tutorials", tags=["Tutorials"])


# Énoncés et étapes d'un chapitre d'exercices guidés : comptes connectés uniquement, et comptés
# dans la même limite de lecture que les leçons
@router.get("/guided/{path:path}")
async def guided(path: str, _payload: dict = Depends(read_content)) -> dict:
    guide = get_guide(path)
    if guide is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Tutoriel introuvable")
    return guide


class GuidedProgressIn(BaseModel):
    path: str = Field(min_length=3, max_length=80)
    problem_id: str = Field(min_length=1, max_length=40)
    steps_done: int = Field(ge=0, le=100)
    shown: int = Field(default=0, ge=0, le=100)


# Progression de l'élève : enregistrée à chaque étape, relue à l'ouverture du chapitre
@router.post("/guided-progress")
async def save_guided_progress(
    payload: GuidedProgressIn, user_id: str = Depends(get_current_user_id)
) -> dict:
    return await save_progress(
        user_id, payload.path, payload.problem_id, payload.steps_done, payload.shown
    )


@router.get("/guided-progress/{path:path}")
async def guided_progress(path: str, user_id: str = Depends(get_current_user_id)) -> dict:
    return await chapter_progress(user_id, path)
