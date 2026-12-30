from fastapi import APIRouter, Depends, HTTPException

from app.core.permissions import (
    ensure_owner_or_admin,
    ensure_self_or_admin,
    get_current_user_id,
    require_admin,
)
from app.core.security import get_current_user_payload
from app.services.enrollment_service import get_enrollment
from app.services.lesson_progress_service import lesson_status, mark_lesson_completed
from app.services.progress_service import (
    award_certificate,
    calculate_course_progress,
    calculate_global_progress,
    complete_course,
    update_progress,
)
from app.services.resume_service import resume_for_user

router = APIRouter(prefix="/progress", tags=["Progress"])


# L'utilisateur vient du token ; la leçon doit appartenir à un cours auquel il est inscrit
@router.post("/lessons/{lesson_id}/complete")
async def complete_lesson(
    lesson_id: str,
    user_id: str = Depends(get_current_user_id),
):
    return await mark_lesson_completed(user_id, lesson_id)


# Ce qui valide la leçon (lecture ou exercices guidés) et où en est l'élève. Une leçon d'exercices
# déjà tous faits est validée au passage.
@router.get("/lessons/{lesson_id}/status")
async def status_of_lesson(lesson_id: str, user_id: str = Depends(get_current_user_id)):
    return await lesson_status(user_id, lesson_id)


# Pour chaque cours suivi : la prochaine leçon à valider et la progression par chapitre
@router.get("/resume")
async def resume(user_id: str = Depends(get_current_user_id)):
    return await resume_for_user(user_id)


@router.get("/me")
async def my_global_progress(user_id: str = Depends(get_current_user_id)):
    return await calculate_global_progress(user_id)


@router.get("/user/{user_id}")
async def global_progress(
    user_id: str,
    payload: dict = Depends(get_current_user_payload),
):
    ensure_self_or_admin(user_id, payload)
    return await calculate_global_progress(user_id)


@router.get("/course/{enrollment_id}")
async def course_progress(
    enrollment_id: str,
    payload: dict = Depends(get_current_user_payload),
):
    enrollment = await get_enrollment(enrollment_id)
    ensure_owner_or_admin(enrollment, payload)  # adapte le champ "user_id"
    return {"progress": await calculate_course_progress(enrollment_id)}


# Écritures : réservées à l'administration (le calcul normal passe par le serveur)
@router.patch("/update/{enrollment_id}", dependencies=[Depends(require_admin)])
async def update(enrollment_id: str):
    return {"progress": await update_progress(enrollment_id)}


@router.patch("/complete/{enrollment_id}", dependencies=[Depends(require_admin)])
async def complete(enrollment_id: str):
    if not await complete_course(enrollment_id):
        raise HTTPException(status_code=404, detail="Inscription introuvable")
    return {"message": "Cours terminé"}


@router.post("/certificate/{enrollment_id}", dependencies=[Depends(require_admin)])
async def certificate(enrollment_id: str):
    return await award_certificate(enrollment_id)
