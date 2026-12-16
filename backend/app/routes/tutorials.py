from fastapi import APIRouter, Depends, HTTPException, status

from app.core.rate_limit import read_content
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
