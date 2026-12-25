from fastapi import APIRouter, Depends, Response, status

from app.core.permissions import require_admin, require_instructor
from app.core.rate_limit import rate_limit
from app.schemas.organization import (
    CsvImport,
    MemberIdentifier,
    OrganizationCreate,
    OrganizationUpdate,
)
from app.services import organization_service as orgs

router = APIRouter(prefix="/organizations", tags=["Organizations"])

# Administration de la plateforme : écoles, licences, directeurs.
# Direction d'une école (formateur avec org_role=director) : enseignants, import des élèves.


@router.post("/", status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
async def create(data: OrganizationCreate):
    return await orgs.create_organization(data.model_dump())


@router.get("/", dependencies=[Depends(require_admin)])
async def list_all():
    return await orgs.list_organizations()


# Routes de la direction : déclarées avant /{org_id}
@router.get("/mine")
async def mine(viewer: dict = Depends(require_instructor)):
    return await orgs.overview(await orgs.my_organization_id(viewer))


@router.post("/mine/teachers")
async def add_teacher(data: MemberIdentifier, viewer: dict = Depends(require_instructor)):
    return await orgs.add_teacher(await orgs.my_organization_id(viewer), data.identifier)


@router.delete("/mine/members/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_member(user_id: str, viewer: dict = Depends(require_instructor)):
    await orgs.remove_member(await orgs.my_organization_id(viewer), user_id, viewer)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post("/mine/members/{user_id}/reset-password")
async def reset_password(user_id: str, viewer: dict = Depends(require_instructor)):
    """Nouveau mot de passe provisoire pour un élève (fiche perdue, mot de passe expiré)."""
    return await orgs.reset_student_password(await orgs.my_organization_id(viewer), user_id)


@router.post("/mine/parents/invite", dependencies=[Depends(rate_limit("parent_invites", 10, 3600))])
async def invite_parents(viewer: dict = Depends(require_instructor)):
    """SMS d'invitation aux parents fournis par l'import (un par numéro, une seule fois)."""
    return await orgs.send_parent_invites(await orgs.my_organization_id(viewer))


@router.post("/mine/import/preview")
async def import_preview(data: CsvImport, viewer: dict = Depends(require_instructor)):
    """Contrôle du fichier sans rien écrire."""
    return await orgs.preview_import(await orgs.my_organization_id(viewer), data.csv)


@router.post("/mine/import")
async def import_students(data: CsvImport, viewer: dict = Depends(require_instructor)):
    """Import (tout ou rien) ; renvoie la fiche des identifiants et mots de passe provisoires à distribuer."""
    return await orgs.commit_import(await orgs.my_organization_id(viewer), data.csv, viewer)


@router.put("/{org_id}", dependencies=[Depends(require_admin)])
async def update(org_id: str, data: OrganizationUpdate):
    return await orgs.update_organization(
        org_id, data.model_dump(exclude_unset=True, exclude_none=True)
    )


@router.post("/{org_id}/directors", dependencies=[Depends(require_admin)])
async def add_director(org_id: str, data: MemberIdentifier):
    return await orgs.add_director(org_id, data.identifier)
