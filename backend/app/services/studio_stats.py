"""Statistiques formateur : agrégations pures, testables sans base de données."""

from collections import defaultdict

MIN_ANSWERS_HARD = 2  # une question répondue une seule fois ne dit rien de sa difficulté


def aggregate_course_stats(attempts: list[dict], question_meta: dict[str, dict]) -> dict:
    """
    attempts : tentatives corrigées (answers = [{question_id, is_correct}], user_id).
    question_meta : id de question -> {chapter_id, lesson_id, text}.
    Retourne {chapters: [...], questions: [...]} ; les questions inconnues sont ignorées.
    """
    ch_answered: dict[str, int] = defaultdict(int)
    ch_wrong: dict[str, int] = defaultdict(int)
    q_answered: dict[str, int] = defaultdict(int)
    q_wrong: dict[str, int] = defaultdict(int)
    ch_students: dict[str, set] = defaultdict(set)

    for attempt in attempts:
        for answer in attempt.get("answers", []):
            qid = answer["question_id"]
            meta = question_meta.get(qid)
            if meta is None:
                continue
            chapter = meta["chapter_id"]
            ch_answered[chapter] += 1
            q_answered[qid] += 1
            ch_students[chapter].add(attempt.get("user_id"))
            if not answer["is_correct"]:
                ch_wrong[chapter] += 1
                q_wrong[qid] += 1

    chapters = [
        {
            "chapter_id": ch,
            "answered": total,
            "students": len(ch_students[ch]),
            "success_rate": round(100 * (total - ch_wrong[ch]) / total, 1),
        }
        for ch, total in ch_answered.items()
    ]
    chapters.sort(key=lambda c: (c["success_rate"], c["chapter_id"]))

    questions = [
        {
            "question_id": qid,
            "chapter_id": question_meta[qid]["chapter_id"],
            "lesson_id": question_meta[qid]["lesson_id"],
            "text": question_meta[qid]["text"],
            "answered": total,
            "error_rate": round(100 * q_wrong[qid] / total, 1),
        }
        for qid, total in q_answered.items()
        if total >= MIN_ANSWERS_HARD
    ]
    questions.sort(key=lambda q: (-q["error_rate"], -q["answered"], q["question_id"]))
    return {"chapters": chapters, "questions": questions}


def completion_rate(enrolled: int, completed: int) -> float:
    return round(100 * completed / enrolled, 1) if enrolled else 0.0


def mean(values: list[float]) -> float | None:
    return round(sum(values) / len(values), 1) if values else None
