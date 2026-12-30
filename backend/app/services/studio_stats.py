"""Statistiques formateur : agrégations pures, testables sans base de données."""

from collections import Counter, defaultdict

from app.services.numeric_answer import UnreadableAnswer, read_number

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


MIN_ANSWERS_RELIABLE = 5  # en dessous, le taux de réussite est affiché comme indicatif


def _wrong_key(question: dict, selected: str | None) -> tuple[str, str]:
    """Clé de regroupement d'une réponse fausse et son libellé : 4/6, 0,667 et 0,6667 se regroupent."""
    if selected is None or not str(selected).strip():
        return ("", "")
    text = " ".join(str(selected).split())
    if question.get("kind") == "number":
        try:
            return (f"n:{read_number(text):.3g}", text)
        except UnreadableAnswer:
            pass
    return ("t:" + text.lower(), text)


def quiz_question_stats(attempts: list[dict], questions: list[dict]) -> dict:
    """
    Statistiques d'un quiz, question par question.
    attempts : tentatives corrigées ; questions : documents avec _id (ou id) et kind.
    Pour chaque question : réponses, réussites, taux, sans-réponse et erreur la plus fréquente.
    """
    by_id = {str(q.get("_id", q.get("id"))): q for q in questions}
    answered: dict[str, int] = defaultdict(int)
    correct: dict[str, int] = defaultdict(int)
    blank: dict[str, int] = defaultdict(int)
    wrong: dict[str, Counter] = defaultdict(Counter)
    labels: dict[str, dict[str, Counter]] = defaultdict(lambda: defaultdict(Counter))
    students: set = set()

    for attempt in attempts:
        students.add(attempt.get("user_id"))
        for answer in attempt.get("answers", []):
            qid = answer.get("question_id")
            question = by_id.get(qid)
            if question is None:
                continue
            answered[qid] += 1
            if answer.get("is_correct"):
                correct[qid] += 1
                continue
            key, label = _wrong_key(question, answer.get("selected_answer"))
            if not key:
                blank[qid] += 1
            else:
                wrong[qid][key] += 1
                labels[qid][key][label] += 1

    rows = []
    for qid in by_id:
        total = answered[qid]
        top = wrong[qid].most_common(1)
        top_key, top_count = top[0] if top else ("", 0)
        rows.append(
            {
                "question_id": qid,
                "answered": total,
                "correct": correct[qid],
                "unanswered": blank[qid],
                "success_rate": round(100 * correct[qid] / total, 1) if total else None,
                "reliable": total >= MIN_ANSWERS_RELIABLE,
                # Le libellé le plus tapé parmi les écritures d'une même valeur
                "top_wrong_answer": labels[qid][top_key].most_common(1)[0][0] if top_key else None,
                "top_wrong_count": top_count,
            }
        )
    return {"attempts": len(attempts), "students": len(students), "questions": rows}


def completion_rate(enrolled: int, completed: int) -> float:
    return round(100 * completed / enrolled, 1) if enrolled else 0.0


def mean(values: list[float]) -> float | None:
    return round(sum(values) / len(values), 1) if values else None
