"""Duplication d'un cours : chapitres, leçons, quiz et questions (jamais les inscrits ni les tentatives)."""

from datetime import timedelta

from app.core.database import (
    courses_collection,
    lessons_collection,
    modules_collection,
    questions_collection,
    quizzes_collection,
)
from app.services.common import now, serialize, to_list


def _clean(doc: dict, **overrides) -> dict:
    copy = {k: v for k, v in doc.items() if k != "_id"}
    copy.update(overrides)
    return copy


async def duplicate_course(course_id: str, owner_id: str) -> dict:
    """La copie est un brouillon appartenant à `owner_id`."""
    from app.services.access_service import get_course_doc

    source = await get_course_doc(course_id)
    base = now()
    course = _clean(
        source,
        title=f"{source['title']} (copie)"[:200],
        instructor_id=owner_id,
        active=False,
        archived=False,
        created_at=base,
        updated_at=None,
    )
    new_course_id = str((await courses_collection.insert_one(course)).inserted_id)
    course["_id"] = new_course_id

    modules = await to_list(modules_collection.find({"course_id": course_id}).sort("order", 1))
    tick = 0
    for module in modules:
        new_module_id = str(
            (
                await modules_collection.insert_one(
                    _clean(module, course_id=new_course_id, created_at=base, updated_at=None)
                )
            ).inserted_id
        )
        lessons = await to_list(
            lessons_collection.find({"module_id": str(module["_id"])}).sort("created_at", 1)
        )
        for lesson in lessons:
            tick += 1  # l'ordre des leçons suit created_at : on le préserve
            new_lesson_id = str(
                (
                    await lessons_collection.insert_one(
                        _clean(
                            lesson,
                            module_id=new_module_id,
                            created_at=base + timedelta(milliseconds=tick),
                            updated_at=None,
                        )
                    )
                ).inserted_id
            )
            quizzes = await to_list(quizzes_collection.find({"lesson_id": str(lesson["_id"])}))
            for quiz in quizzes:
                new_quiz_id = str(
                    (
                        await quizzes_collection.insert_one(
                            _clean(quiz, lesson_id=new_lesson_id, created_at=base, updated_at=None)
                        )
                    ).inserted_id
                )
                questions = await to_list(
                    questions_collection.find({"quiz_id": str(quiz["_id"])}).sort("order", 1)
                )
                if questions:
                    await questions_collection.insert_many(
                        [
                            _clean(q, quiz_id=new_quiz_id, created_at=base.isoformat(), updated_at=None)
                            for q in questions
                        ]
                    )
    return serialize(course)
