from fastapi import APIRouter, Depends

from app.core.permissions import ensure_owner_or_admin, get_current_user_id, require_admin
from app.core.rate_limit import rate_limit
from app.core.security import get_current_user_payload
from app.schemas.certificate import (
    CertificateResponse,
    CertificateVerifyResponse,
    HolderNameResponse,
    HolderNameUpdate,
)
from app.services.certificate_service import (
    admin_set_holder_name,
    get_certificate,
    get_holder_name,
    list_user_certificates,
    set_holder_name,
    verify_certificate,
)

router = APIRouter(prefix="/certificates", tags=["Certificates"])


@router.get("/me", response_model=list[CertificateResponse])
async def my_certificates(user_id: str = Depends(get_current_user_id)):
    return await list_user_certificates(user_id)


# Nom imprimé sur les attestations : l'élève le donne une fois, l'administration peut le corriger
@router.get("/holder-name", response_model=HolderNameResponse)
async def read_holder_name(user_id: str = Depends(get_current_user_id)):
    return await get_holder_name(user_id)


@router.post("/holder-name", response_model=HolderNameResponse)
async def choose_holder_name(data: HolderNameUpdate, user_id: str = Depends(get_current_user_id)):
    return await set_holder_name(user_id, data.full_name)


@router.put(
    "/holder-name/{user_id}",
    response_model=HolderNameResponse,
    dependencies=[Depends(require_admin)],
)
async def correct_holder_name(user_id: str, data: HolderNameUpdate):
    return await admin_set_holder_name(user_id, data.full_name)


# Vérification publique : un employeur peut contrôler un numéro de certificat
@router.get(
    "/verify/{number}",
    response_model=CertificateVerifyResponse,
    dependencies=[Depends(rate_limit("certificate_verify", 60, 60))],
)
async def verify(number: str):
    return await verify_certificate(number)


@router.get(
    "/user/{user_id}",
    response_model=list[CertificateResponse],
    dependencies=[Depends(require_admin)],
)
async def user_certificates(user_id: str):
    return await list_user_certificates(user_id)


@router.get("/{certificate_id}", response_model=CertificateResponse)
async def get_one(
    certificate_id: str,
    payload: dict = Depends(get_current_user_payload),
):
    certificate = await get_certificate(certificate_id)
    ensure_owner_or_admin(certificate, payload)
    return certificate
