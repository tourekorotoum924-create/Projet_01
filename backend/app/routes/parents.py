from fastapi import APIRouter, Depends, Response, status
from pydantic import BaseModel, Field

from app.core.permissions import get_current_user_id
from app.core.rate_limit import rate_limit
from app.services import parent_service

router = APIRouter(prefix="/parents", tags=["Parents"])

# Élève connecté : le numéro du parent qui recevra le bilan du dimanche.
# Parent (sans compte) : accepter ou arrêter, depuis le lien reçu par SMS.


class ParentPhone(BaseModel):
    phone: str = Field(min_length=8, max_length=30)


@router.get("/me")
async def get_mine(user_id: str = Depends(get_current_user_id)):
    return await parent_service.get_contact(user_id)


@router.put("/me")
async def set_mine(data: ParentPhone, user_id: str = Depends(get_current_user_id)):
    """Enregistre le numéro et envoie au parent le SMS d'invitation (lien pour accepter)."""
    return await parent_service.set_contact(user_id, data.phone)


@router.post("/me/resend")
async def resend(user_id: str = Depends(get_current_user_id)):
    return await parent_service.resend_invite(user_id)


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
async def remove(user_id: str = Depends(get_current_user_id)):
    await parent_service.remove_contact(user_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


_public_limit = [Depends(rate_limit("parent_link", 60, 3600))]


@router.get("/link/{token}", dependencies=_public_limit)
async def link_info(token: str):
    return await parent_service.public_info(token)


@router.post("/link/{token}/confirm", dependencies=_public_limit)
async def confirm(token: str):
    return await parent_service.confirm(token)


@router.post("/link/{token}/stop", dependencies=_public_limit)
async def stop(token: str):
    return await parent_service.stop(token)
