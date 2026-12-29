"""Calcul de note et d'échéance : fonctions pures, testables sans base de données."""

from datetime import datetime, timedelta

from app.services.numeric_answer import same_number


def is_right(question: dict, selected: str | None) -> bool:
    """QCM : l'option choisie ; réponse numérique : la valeur tapée (2/3, 0,667, √2…)."""
    if selected is None:
        return False
    if question.get("kind") == "number":
        return same_number(selected, question["correct_answer"])
    return selected == question["correct_answer"]


def compute_grade(
    questions: list[dict],
    answers_by_question: dict[str, str],
    passing_score: float,
) -> dict:
    """
    questions : documents avec _id (ou id), correct_answer et points.
    answers_by_question : id de question -> texte de l'option choisie.
    Une question sans réponse compte comme fausse.
    """
    score = 0.0
    max_score = 0.0
    graded: list[dict] = []

    for question in questions:
        question_id = str(question.get("_id", question.get("id")))
        points = float(question.get("points", 1))
        selected = answers_by_question.get(question_id)
        correct = is_right(question, selected)

        max_score += points
        if correct:
            score += points
        graded.append(
            {"question_id": question_id, "selected_answer": selected, "is_correct": correct}
        )

    percentage = round(100 * score / max_score, 2) if max_score else 0.0
    return {
        "score": score,
        "max_score": max_score,
        "percentage": percentage,
        "passed": max_score > 0 and percentage >= passing_score,
        "answers": graded,
    }


def course_is_complete(progress: int, quiz_passed: list[bool]) -> bool:
    """Un cours est terminé quand toutes les leçons le sont ET tous les quiz sont réussis."""
    return progress >= 100 and all(quiz_passed)


def deadline_for(started_at: datetime, time_limit_minutes: int | None) -> datetime | None:
    """Heure limite d'une tentative ; None si le quiz n'a pas de limite de temps."""
    if not time_limit_minutes:
        return None
    return started_at + timedelta(minutes=time_limit_minutes)


def is_late(now: datetime, deadline: datetime | None, grace_seconds: int) -> bool:
    """Vrai si la réponse arrive après l'échéance, marge réseau comprise."""
    return deadline is not None and now > deadline + timedelta(seconds=grace_seconds)
