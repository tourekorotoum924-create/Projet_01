from typing import Literal

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel, Field

from app.core.config import settings
from app.core.permissions import require_instructor
from app.core.rate_limit import rate_limit
from app.services import studio_service
from app.services.access_service import (
    course_id_for_lesson,
    course_id_for_quiz,
    ensure_can_edit_course,
)
from app.services.common import not_found

router = APIRouter(prefix="/studio", tags=["Studio"])


class QuestionDraft(BaseModel):
    question: str = Field(min_length=1, max_length=1000)
    # QCM : 2 à 8 options ; réponse numérique : aucune (vérifié avec la bonne réponse)
    kind: Literal["choice", "number"] = "choice"
    options: list[str] = Field(default_factory=list, max_length=8)
    correct_answer: str
    explanation: str | None = Field(default=None, max_length=1000)
    points: int = Field(default=1, ge=1, le=100)


class BulkQuestions(BaseModel):
    questions: list[QuestionDraft] = Field(min_length=1, max_length=30)


class BankCopy(BaseModel):
    question_ids: list[str] = Field(min_length=1, max_length=30)


class GenerateRequest(BaseModel):
    topic: str = Field(min_length=3, max_length=300)
    level: str = Field(default="Terminale C", max_length=100)
    difficulty: str = Field(default="moyenne", pattern="^(facile|moyenne|difficile)$")
    count: int = Field(default=5, ge=1, le=10)
    lesson_id: str | None = None  # contenu de la leçon fourni comme contexte


@router.get("/overview")
async def overview(viewer: dict = Depends(require_instructor)):
    return await studio_service.course_overview(viewer)


@router.get("/courses/{course_id}/analytics")
async def analytics(course_id: str, viewer: dict = Depends(require_instructor)):
    return await studio_service.course_analytics(course_id, viewer)


@router.get("/courses/{course_id}/learners")
async def learners(course_id: str, viewer: dict = Depends(require_instructor)):
    return await studio_service.course_learners(course_id, viewer)


@router.get("/quizzes/{quiz_id}/question-stats")
async def quiz_question_stats(quiz_id: str, viewer: dict = Depends(require_instructor)):
    await ensure_can_edit_course(await course_id_for_quiz(quiz_id), viewer)
    return await studio_service.quiz_stats(quiz_id)


@router.get("/bank")
async def bank(
    q: str = Query("", max_length=100),
    course_id: str | None = None,
    viewer: dict = Depends(require_instructor),
):
    return await studio_service.search_bank(viewer, q, course_id)


@router.post("/quizzes/{quiz_id}/questions/bulk", status_code=201)
async def bulk_add(quiz_id: str, data: BulkQuestions, viewer: dict = Depends(require_instructor)):
    await ensure_can_edit_course(await course_id_for_quiz(quiz_id), viewer)
    added = await studio_service.add_questions(quiz_id, [d.model_dump() for d in data.questions])
    return {"added": added}


@router.post("/quizzes/{quiz_id}/questions/from-bank", status_code=201)
async def from_bank(quiz_id: str, data: BankCopy, viewer: dict = Depends(require_instructor)):
    await ensure_can_edit_course(await course_id_for_quiz(quiz_id), viewer)
    return {"added": await studio_service.copy_from_bank(quiz_id, data.question_ids, viewer)}


@router.get("/ai/status")
async def ai_status(_: dict = Depends(require_instructor)):
    return {"enabled": bool(settings.ANTHROPIC_API_KEY)}


@router.post("/ai/exercises", dependencies=[Depends(rate_limit("ai", 20, 3600))])
async def generate(data: GenerateRequest, viewer: dict = Depends(require_instructor)):
    """Brouillons à relire : rien n'est enregistré ici."""
    context = ""
    if data.lesson_id:
        from app.core.database import lessons_collection
        from app.services.common import oid

        await ensure_can_edit_course(await course_id_for_lesson(data.lesson_id), viewer)
        lesson = await lessons_collection.find_one({"_id": oid(data.lesson_id, "lesson id")})
        if not lesson:
            raise not_found("Lesson")
        context = lesson.get("content", "")
    return {
        "questions": await studio_service.generate_exercises(
            topic=data.topic,
            level=data.level,
            count=data.count,
            difficulty=data.difficulty,
            context=context,
        )
    }
