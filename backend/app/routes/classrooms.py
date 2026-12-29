from fastapi import APIRouter, Depends, Response, status

from app.core.permissions import require_instructor
from app.core.rate_limit import rate_limit
from app.core.security import get_current_user_payload
from app.schemas.classroom import ClassroomCreate, ClassroomJoin, ClassroomUpdate
from app.services import classroom_service

router = APIRouter(prefix="/classrooms", tags=["Classrooms"])

# Enseignant (formateur ou administrateur) : ses classes, leur code d'invitation et le tableau de bord.
# Élève (tout compte connecté) : rejoindre une classe avec son code, voir ses classes, en partir.


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create(data: ClassroomCreate, viewer: dict = Depends(require_instructor)):
    return await classroom_service.create_classroom(data, viewer)


@router.get("/")
async def list_mine_as_teacher(viewer: dict = Depends(require_instructor)):
    return await classroom_service.list_classrooms(viewer)


# Routes élève : déclarées avant /{classroom_id} pour ne pas être prises pour un identifiant
@router.get("/mine")
async def list_mine_as_student(viewer: dict = Depends(get_current_user_payload)):
    return await classroom_service.my_classrooms(viewer)


@router.post("/join", dependencies=[Depends(rate_limit("classroom_join", 20, 3600))])
async def join(data: ClassroomJoin, viewer: dict = Depends(get_current_user_payload)):
    return await classroom_service.join_classroom(data.code, viewer)


@router.get("/{classroom_id}")
async def get_one(classroom_id: str, viewer: dict = Depends(require_instructor)):
    return await classroom_service.get_classroom(classroom_id, viewer)


@router.put("/{classroom_id}")
async def update(
    classroom_id: str, data: ClassroomUpdate, viewer: dict = Depends(require_instructor)
):
    return await classroom_service.update_classroom(classroom_id, data, viewer)


@router.delete("/{classroom_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete(classroom_id: str, viewer: dict = Depends(require_instructor)):
    await classroom_service.delete_classroom(classroom_id, viewer)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post("/{classroom_id}/code")
async def new_code(classroom_id: str, viewer: dict = Depends(require_instructor)):
    return await classroom_service.regenerate_code(classroom_id, viewer)


@router.delete("/{classroom_id}/students/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_student(
    classroom_id: str, user_id: str, viewer: dict = Depends(require_instructor)
):
    await classroom_service.remove_student(classroom_id, user_id, viewer)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# Rendre une tentative de quiz à un élève de la classe
@router.post("/{classroom_id}/students/{user_id}/quizzes/{quiz_id}/attempts")
async def grant_attempt(
    classroom_id: str, user_id: str, quiz_id: str, viewer: dict = Depends(require_instructor)
):
    return await classroom_service.grant_attempt(classroom_id, user_id, quiz_id, viewer)


@router.get("/{classroom_id}/dashboard")
async def dashboard(classroom_id: str, viewer: dict = Depends(require_instructor)):
    return await classroom_service.classroom_dashboard(classroom_id, viewer)


@router.post("/{classroom_id}/leave", status_code=status.HTTP_204_NO_CONTENT)
async def leave(classroom_id: str, viewer: dict = Depends(get_current_user_payload)):
    await classroom_service.leave_classroom(classroom_id, viewer)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
