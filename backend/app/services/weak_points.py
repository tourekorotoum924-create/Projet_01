"""Suivi des erreurs par chapitre : agrégation pure, testable sans base de données."""

from collections import defaultdict


def aggregate_weak_points(attempts: list[dict], question_chapter: dict[str, str]) -> list[dict]:
    """
    attempts : tentatives corrigées, de la plus ancienne à la plus récente, avec `answers`
      (liste de {question_id, is_correct}).
    question_chapter : id de question -> id de chapitre (module).
    Retourne une liste par chapitre, du plus faible au plus solide :
      answered, wrong, error_rate (%), still_wrong (questions dont la DERNIÈRE réponse est fausse).
    Les questions inconnues (supprimées) sont ignorées.
    """
    answered: dict[str, int] = defaultdict(int)
    wrong: dict[str, int] = defaultdict(int)
    last_result: dict[str, bool] = {}

    for attempt in attempts:
        for answer in attempt.get("answers", []):
            question_id = answer["question_id"]
            chapter = question_chapter.get(question_id)
            if chapter is None:
                continue
            answered[chapter] += 1
            if not answer["is_correct"]:
                wrong[chapter] += 1
            last_result[question_id] = bool(answer["is_correct"])

    still_wrong: dict[str, int] = defaultdict(int)
    for question_id, ok in last_result.items():
        if not ok:
            still_wrong[question_chapter[question_id]] += 1

    rows = [
        {
            "chapter_id": chapter,
            "answered": total,
            "wrong": wrong[chapter],
            "error_rate": round(100 * wrong[chapter] / total, 1),
            "still_wrong": still_wrong[chapter],
        }
        for chapter, total in answered.items()
    ]
    rows.sort(key=lambda r: (-r["still_wrong"], -r["error_rate"], r["chapter_id"]))
    return rows
