from fastapi import APIRouter, Depends

from app.core.permissions import get_current_user_id, require_instructor
from app.core.rate_limit import user_rate_limit
from app.core.security import get_current_user_payload
from app.schemas.draft import DraftData, DraftResponse, DraftSaved, DraftStudentSummary
from app.services.access_service import (
    course_id_for_quiz,
    ensure_can_edit_course,
    ensure_can_read_course_content,
)
from app.services.draft_service import (
    get_my_draft,
    list_my_drafts,
    list_students_with_drafts,
    question_context,
    save_draft,
    student_drafts,
)

router = APIRouter(prefix="/drafts", tags=["Drafts"])

# L'enregistrement automatique envoie au plus une requête toutes les quelques secondes :
# cette limite n'arrête qu'un script.
_save_limit = user_rate_limit("draft_save", 120, 60)


# ---------- Élève : son propre brouillon (l'utilisateur vient toujours du cookie) ----------


@router.put("/questions/{question_id}", response_model=DraftSaved)
async def save(
    question_id: str,
    data: DraftData,
    user_id: str = Depends(get_current_user_id),
    token: dict = Depends(_save_limit),
):
    context = await question_context(question_id)
    await ensure_can_read_course_content(context["course_id"], token)
    return await save_draft(user_id, context, data.model_dump(mode="json"))


@router.get("/questions/{question_id}/me", response_model=DraftResponse | None)
async def my_draft(
    question_id: str,
    user_id: str = Depends(get_current_user_id),
    token: dict = Depends(get_current_user_payload),
):
    context = await question_context(question_id)
    await ensure_can_read_course_content(context["course_id"], token)
    return await get_my_draft(user_id, context["question_id"])


@router.get("/quizzes/{quiz_id}/me", response_model=list[DraftResponse])
async def my_quiz_drafts(
    quiz_id: str,
    user_id: str = Depends(get_current_user_id),
    token: dict = Depends(get_current_user_payload),
):
    await ensure_can_read_course_content(await course_id_for_quiz(quiz_id), token)
    return await list_my_drafts(user_id, quiz_id)


# ---------- Enseignant du cours (ou administrateur) ----------


@router.get("/quizzes/{quiz_id}/students", response_model=list[DraftStudentSummary])
async def students(quiz_id: str, token: dict = Depends(require_instructor)):
    await ensure_can_edit_course(await course_id_for_quiz(quiz_id), token)
    return await list_students_with_drafts(quiz_id)


@router.get("/quizzes/{quiz_id}/students/{user_id}", response_model=list[DraftResponse])
async def student(quiz_id: str, user_id: str, token: dict = Depends(require_instructor)):
    await ensure_can_edit_course(await course_id_for_quiz(quiz_id), token)
    return await student_drafts(quiz_id, user_id)
