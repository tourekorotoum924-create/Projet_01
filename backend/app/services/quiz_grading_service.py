from fastapi import HTTPException, status

from app.core.config import settings
from app.core.database import (
    enrollments_collection,
    questions_collection,
    quiz_attempts_collection,
    quizzes_collection,
)
from app.services.access_service import course_id_for_quiz, get_course_doc
from app.services.common import not_found, now, oid, to_list
from app.services.gamification_service import on_quiz_passed
from app.services.grading import compute_grade, deadline_for, is_late
from app.services.progress_service import evaluate_completion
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
    quiz, _ = await _context(user_id, quiz_id, enrollment_id)
    current = now()

    open_attempt = await _open_attempt(user_id, quiz_id)
    if open_attempt:
        if not is_late(current, open_attempt.get("deadline"), settings.QUIZ_TIME_GRACE_SECONDS):
            return _start_payload(open_attempt, quiz)
        # Temps écoulé sans remise : la tentative est perdue, et elle compte
        await quiz_attempts_collection.update_one(
            {"_id": open_attempt["_id"]}, {"$set": {"status": "expired", "submitted_at": current}}
        )

    used = await quiz_attempts_collection.count_documents({"user_id": user_id, "quiz_id": quiz_id})
    if used >= quiz.get("max_attempts", 3):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Maximum number of attempts reached"
        )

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
    quiz, _ = await _context(user_id, quiz_id, enrollment_id)
    current = now()

    open_attempt = await _open_attempt(user_id, quiz_id)
    if open_attempt:
        if is_late(current, open_attempt.get("deadline"), settings.QUIZ_TIME_GRACE_SECONDS):
            await quiz_attempts_collection.update_one(
                {"_id": open_attempt["_id"]}, {"$set": {"status": "expired", "submitted_at": current}}
            )
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Time limit exceeded")
    elif quiz.get("time_limit"):
        # Un quiz chronométré ne se remet pas sans départ : sinon la limite serait contournable
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Start the quiz first: it has a time limit"
        )
    else:
        used = await quiz_attempts_collection.count_documents({"user_id": user_id, "quiz_id": quiz_id})
        if used >= quiz.get("max_attempts", 3):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT, detail="Maximum number of attempts reached"
            )

    questions = await to_list(
        questions_collection.find({"quiz_id": quiz_id, "active": {"$ne": False}})
    )
    if not questions:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Quiz has no questions")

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

    # Un quiz réussi peut terminer le cours et délivrer l'attestation
    if grade["passed"]:
        await on_quiz_passed(user_id, quiz_id, grade["percentage"])
        await evaluate_completion(enrollment_id)

    return {
        "id": str(attempt_id),
        "score": grade["score"],
        "max_score": grade["max_score"],
        "percentage": grade["percentage"],
        "passed": grade["passed"],
        "submitted_at": current,
    }
