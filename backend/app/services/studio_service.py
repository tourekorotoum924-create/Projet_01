"""Espace formateur : tableau de bord, apprenants, banque de questions, ajout groupé, IA."""

import re

import httpx
from fastapi import HTTPException, status

from app.core.config import settings
from app.core.database import (
    courses_collection,
    enrollments_collection,
    lessons_collection,
    modules_collection,
    questions_collection,
    quiz_attempts_collection,
    quizzes_collection,
    users_collection,
)
from app.services.access_service import can_manage_course, is_admin
from app.services.ai_exercises import GenerationError, build_prompt, parse_generated
from app.services.common import not_found, now, oid, to_list
from app.services.question_service import _validate_answer
from app.services.studio_stats import (
    aggregate_course_stats,
    completion_rate,
    mean,
    quiz_question_stats,
)


def _oids(ids) -> list:
    return [oid(i) for i in ids]


async def _course_tree(course_id: str) -> dict:
    """Chapitres, leçons, quiz et questions d'un cours."""
    modules = await to_list(modules_collection.find({"course_id": course_id}).sort("order", 1))
    module_ids = [str(m["_id"]) for m in modules]
    lessons = await to_list(lessons_collection.find({"module_id": {"$in": module_ids}}))
    lesson_ids = [str(le["_id"]) for le in lessons]
    quizzes = await to_list(quizzes_collection.find({"lesson_id": {"$in": lesson_ids}}))
    quiz_ids = [str(q["_id"]) for q in quizzes]
    questions = await to_list(questions_collection.find({"quiz_id": {"$in": quiz_ids}}))
    return {"modules": modules, "lessons": lessons, "quizzes": quizzes, "questions": questions}


async def course_overview(viewer: dict) -> list[dict]:
    """Une ligne par cours du formateur (tous pour un admin) : inscrits, achèvement, note moyenne."""
    query = {} if is_admin(viewer) else {"instructor_id": str(viewer["sub"])}
    courses = await to_list(courses_collection.find(query).sort("created_at", -1))
    rows = []
    for course in courses:
        cid = str(course["_id"])
        enrollments = await to_list(enrollments_collection.find({"course_id": cid}))
        completed = sum(1 for e in enrollments if e.get("completed"))
        scores = [e["final_score"] for e in enrollments if e.get("final_score") is not None]
        rows.append(
            {
                "course_id": cid,
                "title": course["title"],
                "active": course.get("active", False),
                "archived": course.get("archived", False),
                "enrolled": len(enrollments),
                "completed": completed,
                "completion_rate": completion_rate(len(enrollments), completed),
                "average_score": mean([float(s) for s in scores]),
            }
        )
    return rows


async def course_analytics(course_id: str, viewer: dict) -> dict:
    course = await courses_collection.find_one({"_id": oid(course_id, "course id")})
    if not course:
        raise not_found("Course")
    if not can_manage_course(course, viewer):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")

    tree = await _course_tree(course_id)
    lesson_by_id = {str(le["_id"]): le for le in tree["lessons"]}
    quiz_lesson = {str(q["_id"]): q["lesson_id"] for q in tree["quizzes"]}
    module_by_id = {str(m["_id"]): m for m in tree["modules"]}

    question_meta: dict[str, dict] = {}
    for q in tree["questions"]:
        lesson_id = quiz_lesson.get(q["quiz_id"])
        lesson = lesson_by_id.get(lesson_id or "")
        if lesson:
            question_meta[str(q["_id"])] = {
                "chapter_id": lesson["module_id"],
                "lesson_id": lesson_id,
                "text": q["question"],
            }

    quiz_ids = [str(q["_id"]) for q in tree["quizzes"]]
    attempts = await to_list(
        quiz_attempts_collection.find({"quiz_id": {"$in": quiz_ids}, "status": "graded"})
    )
    stats = aggregate_course_stats(attempts, question_meta)

    chapters = []
    for row in stats["chapters"]:
        module = module_by_id.get(row["chapter_id"])
        if module:
            chapters.append({**row, "chapter_title": module["title"]})
    hardest = []
    for row in stats["questions"][:10]:
        lesson = lesson_by_id.get(row["lesson_id"])
        module = module_by_id.get(row["chapter_id"])
        hardest.append(
            {
                **row,
                "lesson_title": lesson["title"] if lesson else "",
                "chapter_title": module["title"] if module else "",
            }
        )

    quiz_rows = []
    for quiz in tree["quizzes"]:
        qid = str(quiz["_id"])
        mine = [a for a in attempts if a["quiz_id"] == qid]
        quiz_rows.append(
            {
                "quiz_id": qid,
                "title": quiz["title"],
                "attempts": len(mine),
                "pass_rate": completion_rate(len(mine), sum(1 for a in mine if a.get("passed"))),
                "average_percentage": mean([float(a["percentage"]) for a in mine]),
            }
        )

    overview = next((r for r in await course_overview(viewer) if r["course_id"] == course_id), None)
    return {
        "course_id": course_id,
        "title": course["title"],
        "summary": overview,
        "chapters": chapters,
        "hardest_questions": hardest,
        "quizzes": quiz_rows,
    }


async def quiz_stats(quiz_id: str) -> dict:
    """Réussite question par question d'un quiz (droits vérifiés par la route)."""
    if not await quizzes_collection.find_one({"_id": oid(quiz_id, "quiz id")}):
        raise not_found("Quiz")
    questions = await to_list(questions_collection.find({"quiz_id": quiz_id}, {"kind": 1}))
    attempts = await to_list(
        quiz_attempts_collection.find(
            {"quiz_id": quiz_id, "status": "graded"}, {"user_id": 1, "answers": 1}
        )
    )
    return quiz_question_stats(attempts, questions)


async def course_learners(course_id: str, viewer: dict) -> list[dict]:
    course = await courses_collection.find_one({"_id": oid(course_id, "course id")})
    if not course:
        raise not_found("Course")
    if not can_manage_course(course, viewer):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")

    enrollments = await to_list(enrollments_collection.find({"course_id": course_id}))
    users = await to_list(
        users_collection.find(
            {"_id": {"$in": _oids({e["user_id"] for e in enrollments})}}, {"username": 1}
        )
    )
    names = {str(u["_id"]): u.get("username", "") for u in users}
    rows = [
        {
            "enrollment_id": str(e["_id"]),
            "username": names.get(str(e["user_id"]), ""),  # pas d'e-mail : inutile ici
            "progress": e.get("progress", 0),
            "completed": bool(e.get("completed")),
            "final_score": e.get("final_score"),
            "enrollment_date": e.get("enrollment_date"),
        }
        for e in enrollments
    ]
    rows.sort(key=lambda r: (r["progress"], r["username"]))
    return rows


# --- Banque de questions -------------------------------------------------------------------


async def _manageable_courses(viewer: dict) -> list[dict]:
    query = {} if is_admin(viewer) else {"instructor_id": str(viewer["sub"])}
    return await to_list(courses_collection.find(query))


async def search_bank(
    viewer: dict, text: str = "", course_id: str | None = None, limit: int = 50
) -> list[dict]:
    """Questions des cours du formateur (avec bonnes réponses : il en est l'auteur)."""
    courses = await _manageable_courses(viewer)
    if course_id:
        courses = [c for c in courses if str(c["_id"]) == course_id]
    course_title = {str(c["_id"]): c["title"] for c in courses}
    modules = await to_list(modules_collection.find({"course_id": {"$in": list(course_title)}}))
    module_course = {str(m["_id"]): m["course_id"] for m in modules}
    lessons = await to_list(lessons_collection.find({"module_id": {"$in": list(module_course)}}))
    lesson_course = {str(le["_id"]): module_course[le["module_id"]] for le in lessons}
    quizzes = await to_list(quizzes_collection.find({"lesson_id": {"$in": list(lesson_course)}}))
    quiz_info = {
        str(q["_id"]): {"title": q["title"], "course_id": lesson_course[q["lesson_id"]]}
        for q in quizzes
    }
    query: dict = {"quiz_id": {"$in": list(quiz_info)}}
    if text.strip():
        query["question"] = {"$regex": re.escape(text.strip()), "$options": "i"}
    questions = await to_list(questions_collection.find(query).limit(max(1, min(limit, 100))))
    return [
        {
            "id": str(q["_id"]),
            "quiz_id": q["quiz_id"],
            "quiz_title": quiz_info[q["quiz_id"]]["title"],
            "course_title": course_title[quiz_info[q["quiz_id"]]["course_id"]],
            "question": q["question"],
            "kind": q.get("kind", "choice"),
            "options": q["options"],
            "correct_answer": q["correct_answer"],
            "explanation": q.get("explanation"),
            "points": q.get("points", 1),
        }
        for q in questions
    ]


async def _next_order(quiz_id: str) -> int:
    last = await questions_collection.find_one({"quiz_id": quiz_id}, sort=[("order", -1)])
    return (last["order"] + 1) if last else 1


async def add_questions(quiz_id: str, items: list[dict]) -> int:
    """Ajout groupé : tout est validé avant la première écriture."""
    if not await quizzes_collection.find_one({"_id": oid(quiz_id, "quiz id")}):
        raise not_found("Quiz")
    for item in items:
        _validate_answer(
            item.get("kind", "choice"), item.get("options", []), item["correct_answer"]
        )
        if not item["question"].strip():
            raise HTTPException(status_code=422, detail="question must not be empty")

    order = await _next_order(quiz_id)
    stamp = now().isoformat()
    docs = [
        {
            "quiz_id": quiz_id,
            "question": item["question"].strip(),
            "kind": item.get("kind", "choice"),
            "options": item.get("options", []),
            "correct_answer": item["correct_answer"],
            "explanation": item.get("explanation"),
            "points": max(int(item.get("points", 1)), 1),
            "order": order + i,
            "active": True,
            "created_at": stamp,
            "updated_at": None,
        }
        for i, item in enumerate(items)
    ]
    if docs:
        await questions_collection.insert_many(docs)
    return len(docs)


async def copy_from_bank(quiz_id: str, question_ids: list[str], viewer: dict) -> int:
    """Copie des questions vers un quiz ; chaque source doit appartenir à un cours géré par l'appelant."""
    wanted = await to_list(questions_collection.find({"_id": {"$in": _oids(question_ids)}}))
    if len(wanted) != len(set(question_ids)):
        raise not_found("Question")
    by_id = {str(q["_id"]): q for q in wanted}
    items = []
    for qid in question_ids:
        q = by_id[qid]
        if not await _quiz_is_manageable(q["quiz_id"], viewer):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")
        items.append(q)
    return await add_questions(quiz_id, items)


async def _quiz_is_manageable(quiz_id: str, viewer: dict) -> bool:
    from app.services.access_service import course_id_for_quiz, get_course_doc

    return can_manage_course(await get_course_doc(await course_id_for_quiz(quiz_id)), viewer)


# --- Générateur IA -------------------------------------------------------------------------


async def generate_exercises(
    *, topic: str, level: str, count: int, difficulty: str, context: str = ""
) -> list[dict]:
    if not settings.ANTHROPIC_API_KEY:
        raise HTTPException(
            status_code=503, detail="Générateur IA non configuré (ANTHROPIC_API_KEY)"
        )

    body = {
        "model": settings.AI_MODEL,
        "max_tokens": 4000,
        "messages": [
            {"role": "user", "content": build_prompt(topic, level, count, difficulty, context)}
        ],
    }
    headers = {
        "x-api-key": settings.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
    }
    try:
        async with httpx.AsyncClient(timeout=settings.AI_TIMEOUT_SECONDS) as client:
            response = await client.post(
                "https://api.anthropic.com/v1/messages", json=body, headers=headers
            )
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail="Service IA injoignable") from exc
    if response.status_code != 200:
        raise HTTPException(status_code=502, detail="Le service IA a refusé la demande")

    text = "".join(
        block.get("text", "")
        for block in response.json().get("content", [])
        if block.get("type") == "text"
    )
    try:
        return parse_generated(text, max_items=count)
    except GenerationError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
