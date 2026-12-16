from bson import ObjectId

from app.core.database import (
    courses_collection,
    lessons_collection,
    modules_collection,
    questions_collection,
    quiz_attempts_collection,
    quizzes_collection,
)
from app.services.common import to_list
from app.services.weak_points import aggregate_weak_points


def _oids(ids) -> list[ObjectId]:
    return [ObjectId(i) for i in ids if ObjectId.is_valid(i)]


async def get_weak_points(user_id: str) -> list[dict]:
    attempts = await to_list(
        quiz_attempts_collection.find({"user_id": user_id, "status": "graded"}).sort("submitted_at", 1)
    )
    question_ids = {a["question_id"] for att in attempts for a in att.get("answers", [])}
    if not question_ids:
        return []

    questions = await to_list(questions_collection.find({"_id": {"$in": _oids(question_ids)}}))
    quizzes = await to_list(
        quizzes_collection.find({"_id": {"$in": _oids({q["quiz_id"] for q in questions})}})
    )
    lessons = await to_list(
        lessons_collection.find({"_id": {"$in": _oids({q["lesson_id"] for q in quizzes if q.get("lesson_id")})}})
    )
    modules = await to_list(
        modules_collection.find({"_id": {"$in": _oids({le["module_id"] for le in lessons})}})
    )
    courses = await to_list(
        courses_collection.find({"_id": {"$in": _oids({m["course_id"] for m in modules})}})
    )

    lesson_of_quiz = {str(q["_id"]): q.get("lesson_id") for q in quizzes}
    module_of_lesson = {str(le["_id"]): le["module_id"] for le in lessons}
    question_chapter: dict[str, str] = {}
    for q in questions:
        module_id = module_of_lesson.get(lesson_of_quiz.get(q["quiz_id"]) or "")
        if module_id:
            question_chapter[str(q["_id"])] = module_id

    rows = aggregate_weak_points(attempts, question_chapter)

    module_by_id = {str(m["_id"]): m for m in modules}
    course_title = {str(c["_id"]): c["title"] for c in courses}
    lessons_by_module: dict[str, list[dict]] = {}
    for le in sorted(lessons, key=lambda x: x.get("order", 0)):
        lessons_by_module.setdefault(le["module_id"], []).append(
            {"id": str(le["_id"]), "title": le["title"]}
        )

    result = []
    for row in rows:
        module = module_by_id.get(row["chapter_id"])
        if not module:
            continue
        result.append(
            {
                **row,
                "chapter_title": module["title"],
                "course_id": module["course_id"],
                "course_title": course_title.get(module["course_id"], ""),
                "lessons": lessons_by_module.get(row["chapter_id"], []),
            }
        )
    return result
