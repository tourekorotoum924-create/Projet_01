from typing import Literal

from bson import ObjectId
from fastapi import HTTPException, status

from app.core.config import settings
from app.core.database import (
    enrollments_collection,
    lessons_collection,
    quiz_attempts_collection,
    quizzes_collection,
    remediation_collection,
)
from app.services.access_service import course_id_for_quiz, get_course_doc
from app.services.common import not_found, now, oid, to_list
from app.services.gamification_service import on_quiz_passed
from app.services.grading import compute_grade, deadline_for, is_late
from app.services.progress_service import evaluate_completion
from app.services.quiz_draw_service import close_draw, drawn_questions
from app.services.subscription_service import ensure_access_valid


async def _context(user_id: str, quiz_id: str, enrollment_id: str) -> tuple[dict, dict]:
    """Vérifications communes au départ et à la remise : quiz, inscription, cours, abonnement."""
    quiz = await quizzes_collection.find_one({"_id": oid(quiz_id, "quiz id")})
    if not quiz or not quiz.get("active", True):
        raise not_found("Quiz")

    enrollment = await enrollments_collection.find_one({"_id": oid(enrollment_id, "enrollment id")})
    if not enrollment:
        raise not_found("Enrollment")
    if str(enrollment["user_id"]) != str(user_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")

    # L'inscription doit être celle du cours auquel appartient le quiz
    course_id = await course_id_for_quiz(quiz_id)
    if enrollment["course_id"] != course_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Enrollment does not match this quiz",
        )

    await ensure_access_valid(enrollment, await get_course_doc(course_id))
    return quiz, enrollment


TOO_MANY_ATTEMPTS = (
    "Tu as utilisé toutes tes tentatives pour ce quiz. Termine l'entraînement « À retravailler » "
    "de ce chapitre pour en débloquer une, ou demande à ton enseignant."
)


def allowed_attempts(quiz: dict, enrollment: dict) -> int:
    """Tentatives prévues par le quiz, plus celles rendues (par l'entraînement ou par l'enseignant)."""
    extra = (enrollment.get("extra_attempts") or {}).get(str(quiz["_id"]), 0)
    return int(quiz.get("max_attempts", 3)) + int(extra)


async def _chapter_of_quiz(quiz: dict) -> str | None:
    lesson_id = quiz.get("lesson_id")
    if not lesson_id or not ObjectId.is_valid(str(lesson_id)):
        return None
    lesson = await lessons_collection.find_one({"_id": ObjectId(str(lesson_id))}, {"module_id": 1})
    return lesson.get("module_id") if lesson else None


async def _unlock_state(
    user_id: str, quiz: dict, enrollment: dict
) -> tuple[Literal["ready", "practice", "teacher"], dict | None]:
    """
    Comment obtenir une tentative de plus, d'après la dernière tentative corrigée. Ne modifie rien.
    - ready : toutes les questions ratées ont été refaites juste dans « À retravailler » ;
    - practice : il reste des questions ratées à refaire ;
    - teacher : l'entraînement n'en rendra pas (quiz déjà réussi, ou tentative déjà rendue pour cet échec).
    """
    quiz_id = str(quiz["_id"])
    last = await quiz_attempts_collection.find_one(
        {"user_id": user_id, "quiz_id": quiz_id, "status": "graded"}, sort=[("submitted_at", -1)]
    )
    if not last or last.get("passed"):
        return "teacher", None
    if (enrollment.get("unlocked_by") or {}).get(quiz_id) == str(last["_id"]):
        return "teacher", None
    wrong = {a["question_id"] for a in last.get("answers", []) if not a.get("is_correct")}
    chapter_id = await _chapter_of_quiz(quiz)
    if not wrong or not chapter_id:
        return "teacher", None
    doc = await remediation_collection.find_one({"user_id": user_id, "chapter_id": chapter_id})
    if not doc or not wrong <= set(doc.get("practiced", [])):
        return "practice", None
    return "ready", last


async def unlock_state(user_id: str, quiz: dict, enrollment: dict) -> str:
    return (await _unlock_state(user_id, quiz, enrollment))[0]


async def _unlock_after_practice(user_id: str, quiz: dict, enrollment: dict) -> bool:
    """
    Une tentative de plus quand l'entraînement sur les erreurs de la dernière tentative est terminé.
    Une seule par tentative ratée : un nouvel échec retire ces questions de l'entraînement
    (voir grade_quiz), il faut donc s'entraîner de nouveau.
    """
    _, last = await _unlock_state(user_id, quiz, enrollment)
    if last is None:
        return False
    quiz_id = str(quiz["_id"])
    await enrollments_collection.update_one(
        {"_id": enrollment["_id"]},
        {
            "$inc": {f"extra_attempts.{quiz_id}": 1},
            "$set": {f"unlocked_by.{quiz_id}": str(last["_id"])},
        },
    )
    enrollment.setdefault("extra_attempts", {})[quiz_id] = (
        enrollment.get("extra_attempts", {}).get(quiz_id, 0) + 1
    )
    return True


async def quiz_status(*, user_id: str, quiz_id: str, enrollment_id: str) -> dict:
    """
    Où en est l'élève sur ce quiz, sans rien modifier : la page du quiz s'en sert dès l'ouverture
    (dernier score, tentatives restantes, entraînement à faire avant de rejouer).
    """
    quiz, enrollment = await _context(user_id, quiz_id, enrollment_id)
    used = await quiz_attempts_collection.count_documents({"user_id": user_id, "quiz_id": quiz_id})
    allowed = allowed_attempts(quiz, enrollment)
    graded = await to_list(
        quiz_attempts_collection.find(
            {"user_id": user_id, "quiz_id": quiz_id, "status": "graded"},
            {"percentage": 1, "passed": 1, "submitted_at": 1},
        ).sort("submitted_at", 1)
    )
    practice_ready = (
        used >= allowed and await unlock_state(user_id, quiz, enrollment) == "ready"
    )
    return {
        "attempts_used": used,
        "attempts_allowed": allowed,
        "passed": any(a.get("passed") for a in graded),
        "last_percentage": graded[-1].get("percentage") if graded else None,
        "best_percentage": max((a.get("percentage", 0) for a in graded), default=None),
        # Plus de tentative tant que l'entraînement n'est pas fait (il en rend une)
        "exhausted": used >= allowed and not practice_ready,
        "practice_ready": practice_ready,
    }


async def _ensure_attempt_left(user_id: str, quiz: dict, enrollment: dict) -> None:
    used = await quiz_attempts_collection.count_documents(
        {"user_id": user_id, "quiz_id": str(quiz["_id"])}
    )
    if used < allowed_attempts(quiz, enrollment):
        return
    if await _unlock_after_practice(user_id, quiz, enrollment):
        return
    raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=TOO_MANY_ATTEMPTS)


async def _open_attempt(user_id: str, quiz_id: str) -> dict | None:
    return await quiz_attempts_collection.find_one(
        {"user_id": user_id, "quiz_id": quiz_id, "status": "in_progress"}
    )


def _start_payload(attempt: dict, quiz: dict) -> dict:
    return {
        "attempt_id": str(attempt["_id"]),
        "quiz_id": attempt["quiz_id"],
        "started_at": attempt["started_at"],
        "deadline": attempt.get("deadline"),
        "time_limit": quiz.get("time_limit"),
        "server_time": now(),
    }


async def start_attempt(*, user_id: str, quiz_id: str, enrollment_id: str) -> dict:
    """
    Démarre une tentative et enregistre l'heure limite CÔTÉ SERVEUR.
    Idempotent : si une tentative est déjà en cours et dans les temps, on la reprend
    (recharger la page ne remet pas le chronomètre à zéro).
    """
    quiz, enrollment = await _context(user_id, quiz_id, enrollment_id)
    current = now()

    open_attempt = await _open_attempt(user_id, quiz_id)
    if open_attempt:
        if not is_late(current, open_attempt.get("deadline"), settings.QUIZ_TIME_GRACE_SECONDS):
            return _start_payload(open_attempt, quiz)
        # Temps écoulé sans remise : la tentative est perdue, et elle compte
        await quiz_attempts_collection.update_one(
            {"_id": open_attempt["_id"]}, {"$set": {"status": "expired", "submitted_at": current}}
        )

    await _ensure_attempt_left(user_id, quiz, enrollment)

    attempt = {
        "user_id": user_id,
        "quiz_id": quiz_id,
        "enrollment_id": enrollment_id,
        "status": "in_progress",
        "started_at": current,
        "deadline": deadline_for(current, quiz.get("time_limit")),
        "score": 0.0,
        "max_score": 0.0,
        "percentage": 0.0,
        "passed": False,
        "submitted_at": None,
    }
    result = await quiz_attempts_collection.insert_one(attempt)
    attempt["_id"] = result.inserted_id
    return _start_payload(attempt, quiz)


async def grade_quiz(
    *,
    user_id: str,
    quiz_id: str,
    enrollment_id: str,
    submitted_answers: list[dict],
) -> dict:
    quiz, enrollment = await _context(user_id, quiz_id, enrollment_id)
    current = now()

    open_attempt = await _open_attempt(user_id, quiz_id)
    if open_attempt:
        if is_late(current, open_attempt.get("deadline"), settings.QUIZ_TIME_GRACE_SECONDS):
            await quiz_attempts_collection.update_one(
                {"_id": open_attempt["_id"]},
                {"$set": {"status": "expired", "submitted_at": current}},
            )
            await close_draw(user_id, quiz_id)
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Temps écoulé : la réponse est arrivée après l'heure limite.",
            )
    elif quiz.get("time_limit"):
        # Un quiz chronométré ne se remet pas sans départ : sinon la limite serait contournable
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Ce quiz est chronométré : clique d'abord sur « Commencer le quiz ».",
        )
    else:
        await _ensure_attempt_left(user_id, quiz, enrollment)

    # Correction sur les questions de la tentative : le tirage montré à l'élève, ou toutes
    questions = await drawn_questions(user_id, quiz)
    if not questions:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Ce quiz n'a pas encore de questions"
        )

    grade = compute_grade(
        questions,
        {a["question_id"]: a["selected_answer"] for a in submitted_answers},
        quiz.get("passing_score", 70),
    )

    fields = {
        "answers": grade["answers"],
        "score": grade["score"],
        "max_score": grade["max_score"],
        "percentage": grade["percentage"],
        "passed": grade["passed"],
        "status": "graded",
        "submitted_at": current,
    }
    if open_attempt:
        await quiz_attempts_collection.update_one({"_id": open_attempt["_id"]}, {"$set": fields})
        attempt_id = open_attempt["_id"]
    else:
        result = await quiz_attempts_collection.insert_one(
            {"user_id": user_id, "quiz_id": quiz_id, "enrollment_id": enrollment_id, **fields}
        )
        attempt_id = result.inserted_id
    # Tentative corrigée : la suivante tirera d'autres questions
    await close_draw(user_id, quiz_id)

    # Un quiz réussi peut terminer le cours et délivrer l'attestation
    if grade["passed"]:
        await on_quiz_passed(user_id, quiz_id, grade["percentage"])
        await evaluate_completion(enrollment_id)
    else:
        # Questions de nouveau ratées : à refaire dans l'entraînement avant de débloquer une tentative
        wrong = [a["question_id"] for a in grade["answers"] if not a["is_correct"]]
        if wrong:
            await remediation_collection.update_many(
                {"user_id": user_id}, {"$pull": {"practiced": {"$in": wrong}}}
            )

    used = await quiz_attempts_collection.count_documents({"user_id": user_id, "quiz_id": quiz_id})
    return {
        "id": str(attempt_id),
        "score": grade["score"],
        "max_score": grade["max_score"],
        "percentage": grade["percentage"],
        "passed": grade["passed"],
        "submitted_at": current,
        "attempts_used": used,
        "attempts_allowed": allowed_attempts(quiz, enrollment),
        "corrections": corrections(questions, grade["answers"], reveal=grade["passed"]),
    }


def corrections(questions: list[dict], graded: list[dict], *, reveal: bool) -> list[dict]:
    """
    Correction question par question, dans l'ordre du quiz. Juste ou faux toujours ;
    la bonne réponse et l'explication seulement quand le quiz est réussi : sinon l'élève
    pourrait recopier les réponses à la tentative suivante sans avoir compris.
    """
    by_id = {a["question_id"]: a for a in graded}
    out = []
    for q in sorted(questions, key=lambda x: x.get("order", 0)):
        qid = str(q["_id"])
        answer = by_id.get(qid, {})
        out.append(
            {
                "question_id": qid,
                "question": q["question"],
                "selected_answer": answer.get("selected_answer"),
                "is_correct": bool(answer.get("is_correct")),
                "correct_answer": q["correct_answer"] if reveal else None,
                "explanation": q.get("explanation") if reveal else None,
            }
        )
    return out
