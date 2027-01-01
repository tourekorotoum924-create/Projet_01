"""Remédiation automatique : pour chaque chapitre raté, un parcours relire → méthode → entraînement → quiz.

Tout est recalculé à partir des tentatives de quiz de l'élève : rien à configurer pour l'enseignant.
Seule la progression dans le parcours est enregistrée (collection remediation_progress).
"""

import re
from datetime import timedelta

from bson import ObjectId
from fastapi import HTTPException, status

from app.core.database import (
    courses_collection,
    enrollments_collection,
    lessons_collection,
    modules_collection,
    questions_collection,
    quiz_attempts_collection,
    quizzes_collection,
    remediation_collection,
)
from app.services.common import now, to_list
from app.services.grading import is_right
from app.services.question_service import shuffled
from app.services.quiz_grading_service import allowed_attempts, unlock_state
from app.services.remediation import (
    MANUAL_STEPS,
    build_steps,
    extract_tutorials,
    missed_by_chapter,
    next_step,
    plan_order,
)

RESOLVED_SHOWN_DAYS = 30

EXPLANATION_AFTER_WRONG = 2


def _oids(ids) -> list[ObjectId]:
    return [ObjectId(i) for i in ids if ObjectId.is_valid(str(i))]


def _nothing_to_rework() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_404_NOT_FOUND, detail="Rien à retravailler dans ce chapitre"
    )


async def _load(user_id: str) -> dict:
    """Questions ratées par chapitre, limitées aux cours auxquels l'élève est inscrit, et le contexte utile."""
    attempts = await to_list(
        quiz_attempts_collection.find({"user_id": user_id, "status": "graded"}).sort(
            "submitted_at", 1
        )
    )
    question_ids = {a["question_id"] for att in attempts for a in att.get("answers", [])}
    empty = {"missed": {}, "questions": {}, "quizzes": {}, "modules": {}, "courses": {}}
    if not question_ids:
        return empty

    questions = await to_list(questions_collection.find({"_id": {"$in": _oids(question_ids)}}))
    quizzes = await to_list(
        quizzes_collection.find({"_id": {"$in": _oids({q["quiz_id"] for q in questions})}})
    )
    quiz_lessons = await to_list(
        lessons_collection.find(
            {"_id": {"$in": _oids({q["lesson_id"] for q in quizzes if q.get("lesson_id")})}},
            {"module_id": 1},
        )
    )
    module_of_lesson = {str(le["_id"]): le["module_id"] for le in quiz_lessons}
    modules = await to_list(
        modules_collection.find({"_id": {"$in": _oids(set(module_of_lesson.values()))}})
    )
    enrolled = {
        e["course_id"]
        for e in await to_list(enrollments_collection.find({"user_id": user_id}, {"course_id": 1}))
    }
    modules = [m for m in modules if m["course_id"] in enrolled]
    module_ids = {str(m["_id"]) for m in modules}

    quiz_by_id = {str(q["_id"]): q for q in quizzes}
    question_chapter: dict[str, str] = {}
    for q in questions:
        quiz = quiz_by_id.get(q["quiz_id"])
        module_id = module_of_lesson.get((quiz or {}).get("lesson_id") or "")
        if module_id in module_ids:
            question_chapter[str(q["_id"])] = module_id

    courses = await to_list(
        courses_collection.find(
            {"_id": {"$in": _oids({m["course_id"] for m in modules})}}, {"title": 1}
        )
    )
    return {
        "missed": missed_by_chapter(attempts, question_chapter),
        "questions": {str(q["_id"]): q for q in questions},
        "quizzes": quiz_by_id,
        "modules": {str(m["_id"]): m for m in modules},
        "courses": {str(c["_id"]): c["title"] for c in courses},
    }


async def _sync_progress(user_id: str, missed: dict[str, list[str]]) -> dict[str, dict]:
    """Un chapitre de nouveau raté après avoir été consolidé repart de zéro ; un chapitre commencé qui n'a plus
    de question ratée est marqué consolidé. Retourne chapitre -> progression."""
    docs = {
        d["chapter_id"]: d for d in await to_list(remediation_collection.find({"user_id": user_id}))
    }
    current = now()
    for chapter_id, doc in docs.items():
        if chapter_id in missed and doc.get("resolved_at"):
            fresh = {
                "done": {},
                "practiced": [],
                "wrong": {},
                "resolved_at": None,
                "started_at": current,
            }
            await remediation_collection.update_one({"_id": doc["_id"]}, {"$set": fresh})
            doc.update(fresh)
        elif chapter_id not in missed and not doc.get("resolved_at"):
            await remediation_collection.update_one(
                {"_id": doc["_id"]}, {"$set": {"resolved_at": current}}
            )
            doc["resolved_at"] = current
    return docs


def lessons_to_reread(chapter_lessons: list[dict], quiz_docs: list[dict]) -> list[str]:
    """
    Leçons à relire : le cours du chapitre (« Leçon : … ») et ses exemples résolus, pas la page
    « Défis » où le quiz est rattaché. Sans titre reconnaissable : la première leçon du chapitre.
    """
    course = [
        str(le["_id"])
        for le in chapter_lessons
        if re.search(r"\bleçon\b|exemples? résolus?", le.get("title", ""), re.IGNORECASE)
    ]
    if course:
        return course
    if chapter_lessons:
        return [str(chapter_lessons[0]["_id"])]
    return list(dict.fromkeys(q.get("lesson_id") for q in quiz_docs if q.get("lesson_id")))


async def _plans(ctx: dict, progress: dict[str, dict], user_id: str) -> list[dict]:
    missed = ctx["missed"]
    if not missed:
        return []
    # Leçons des chapitres à retravailler : titres pour « relire », contenu pour trouver les tutoriels
    lessons = await to_list(
        lessons_collection.find(
            {"module_id": {"$in": list(missed)}},
            {"title": 1, "module_id": 1, "content": 1, "order": 1, "created_at": 1},
        )
    )
    lessons_by_module: dict[str, list[dict]] = {}
    for le in sorted(lessons, key=lambda x: (x.get("order", 0), x.get("created_at") or 0)):
        lessons_by_module.setdefault(le["module_id"], []).append(le)

    plans = []
    for chapter_id, qids in missed.items():
        module = ctx["modules"][chapter_id]
        chapter_lessons = lessons_by_module.get(chapter_id, [])
        quiz_ids = list(dict.fromkeys(ctx["questions"][q]["quiz_id"] for q in qids))
        quiz_docs = [ctx["quizzes"][qid] for qid in quiz_ids if qid in ctx["quizzes"]]
        reread_ids = lessons_to_reread(chapter_lessons, quiz_docs)
        title_of = {str(le["_id"]): le["title"] for le in chapter_lessons}
        quizzes_out = []
        enrollment = (
            await enrollments_collection.find_one(
                {"user_id": user_id, "course_id": module["course_id"]}
            )
            or {}
        )
        for quiz in quiz_docs:
            used = await quiz_attempts_collection.count_documents(
                {"user_id": user_id, "quiz_id": str(quiz["_id"])}
            )
            max_attempts = allowed_attempts(quiz, enrollment)
            quizzes_out.append(
                {
                    "quiz_id": str(quiz["_id"]),
                    "title": quiz["title"],
                    "attempts_left": max(0, max_attempts - used),
                    "max_attempts": max_attempts,
                    # Plus de tentative : l'entraînement en rend-il une, ou faut-il l'enseignant ?
                    "unlock": await unlock_state(user_id, quiz, enrollment)
                    if used >= max_attempts
                    else None,
                }
            )
        doc = progress.get(chapter_id, {})
        steps = build_steps(
            lessons=[{"id": lid, "title": title_of.get(lid, "")} for lid in reread_ids],
            tutorials=extract_tutorials([le.get("content", "") for le in chapter_lessons]),
            missed=qids,
            practiced=set(doc.get("practiced", [])),
            quizzes=quizzes_out,
            done=doc.get("done", {}),
        )
        plans.append(
            {
                "chapter_id": chapter_id,
                "chapter_title": module["title"],
                "course_id": module["course_id"],
                "course_title": ctx["courses"].get(module["course_id"], ""),
                "missed_count": len(qids),
                "steps": steps,
                "next_step": next_step(steps),
                "started_at": doc.get("started_at"),
            }
        )
    plans.sort(key=plan_order)
    return plans


async def _resolved(progress: dict[str, dict]) -> list[dict]:
    since = now() - timedelta(days=RESOLVED_SHOWN_DAYS)
    docs = [d for d in progress.values() if d.get("resolved_at") and d["resolved_at"] >= since]
    if not docs:
        return []
    modules = {
        str(m["_id"]): m
        for m in await to_list(
            modules_collection.find({"_id": {"$in": _oids(d["chapter_id"] for d in docs)}})
        )
    }
    out = [
        {
            "chapter_id": d["chapter_id"],
            "chapter_title": modules[d["chapter_id"]]["title"],
            "course_id": modules[d["chapter_id"]]["course_id"],
            "resolved_at": d["resolved_at"],
        }
        for d in docs
        if d["chapter_id"] in modules
    ]
    out.sort(key=lambda r: r["resolved_at"], reverse=True)
    return out


# --- API --------------------------------------------------------------------------------------


async def overview(user_id: str) -> dict:
    ctx = await _load(user_id)
    progress = await _sync_progress(user_id, ctx["missed"])
    return {"chapters": await _plans(ctx, progress, user_id), "resolved": await _resolved(progress)}


async def chapter_detail(user_id: str, chapter_id: str) -> dict:
    ctx = await _load(user_id)
    if chapter_id not in ctx["missed"]:
        raise _nothing_to_rework()
    progress = await _sync_progress(user_id, ctx["missed"])
    plan = next(p for p in await _plans(ctx, progress, user_id) if p["chapter_id"] == chapter_id)
    practiced = set(progress.get(chapter_id, {}).get("practiced", []))
    # Entraînement : énoncé et choix, jamais la bonne réponse (vérifiée côté serveur, une question à la fois)
    plan["practice"] = [
        {
            "id": qid,
            "question": ctx["questions"][qid]["question"],
            "kind": ctx["questions"][qid].get("kind", "choice"),
            "options": shuffled(ctx["questions"][qid].get("options", [])),
            "solved": qid in practiced,
        }
        for qid in ctx["missed"][chapter_id]
    ]
    return plan


async def _ensure_doc(user_id: str, chapter_id: str) -> None:
    await remediation_collection.update_one(
        {"user_id": user_id, "chapter_id": chapter_id},
        {
            "$setOnInsert": {
                "user_id": user_id,
                "chapter_id": chapter_id,
                "done": {},
                "practiced": [],
                "wrong": {},
                "resolved_at": None,
                "started_at": now(),
            }
        },
        upsert=True,
    )


async def mark_step(user_id: str, chapter_id: str, step: str) -> dict:
    if step not in MANUAL_STEPS:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Étape inconnue")
    ctx = await _load(user_id)
    if chapter_id not in ctx["missed"]:
        raise _nothing_to_rework()
    await _sync_progress(user_id, ctx["missed"])
    await _ensure_doc(user_id, chapter_id)
    await remediation_collection.update_one(
        {"user_id": user_id, "chapter_id": chapter_id}, {"$set": {f"done.{step}": now()}}
    )
    return await chapter_detail(user_id, chapter_id)


async def check_practice(user_id: str, chapter_id: str, question_id: str, answer: str) -> dict:
    """Entraînement sans note : la réponse ne compte pas dans les tentatives du quiz."""
    ctx = await _load(user_id)
    missed = ctx["missed"].get(chapter_id)
    if not missed:
        raise _nothing_to_rework()
    if question_id not in missed:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question introuvable")
    await _sync_progress(user_id, ctx["missed"])
    await _ensure_doc(user_id, chapter_id)

    question = ctx["questions"][question_id]
    correct = is_right(
        {**question, "correct_answer": str(question["correct_answer"]).strip()}, answer.strip()
    )
    key = {"user_id": user_id, "chapter_id": chapter_id}
    if correct:
        await remediation_collection.update_one(key, {"$addToSet": {"practiced": question_id}})
    else:
        await remediation_collection.update_one(key, {"$inc": {f"wrong.{question_id}": 1}})
    doc = await remediation_collection.find_one(key)
    solved = len(set(doc.get("practiced", [])) & set(missed))
    wrong = doc.get("wrong", {}).get(question_id, 0)
    # L'explication donne souvent la réponse : elle ne vient qu'après une bonne réponse ou deux essais ratés
    show = correct or wrong >= EXPLANATION_AFTER_WRONG
    return {
        "correct": correct,
        "explanation": question.get("explanation") if show else None,
        "wrong_tries": wrong,
        "solved": solved,
        "total": len(missed),
        "practice_done": solved == len(missed),
    }
