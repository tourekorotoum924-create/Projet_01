"""Remédiation : règles pures, testables sans base de données.

Un chapitre est « à retravailler » tant qu'au moins une de ses questions a été ratée à la DERNIÈRE réponse de
l'élève. Le parcours proposé : relire la leçon, revoir la méthode avec le tutoriel pas à pas, refaire les
questions ratées (entraînement sans note), puis repasser le quiz. Le chapitre est consolidé quand les questions
ratées ont été réussies lors d'une nouvelle tentative de quiz.
"""

import re
from collections import defaultdict

TUTORIAL_LINE = re.compile(r"^\s*Tutoriel\s*:\s*(\S+)\s*$", re.MULTILINE)
MAX_TUTORIALS = 3
MANUAL_STEPS = ("lesson", "tutorial")  # étapes que l'élève valide lui-même en les ouvrant


def missed_by_chapter(
    attempts: list[dict], question_chapter: dict[str, str]
) -> dict[str, list[str]]:
    """
    attempts : tentatives corrigées, de la plus ancienne à la plus récente (answers = [{question_id, is_correct}]).
    Retourne chapitre -> questions dont la dernière réponse est fausse (dans l'ordre de la première rencontre).
    """
    last: dict[str, bool] = {}
    for attempt in attempts:
        for answer in attempt.get("answers", []):
            qid = answer["question_id"]
            if qid in question_chapter:
                last[qid] = bool(answer["is_correct"])
    missed: dict[str, list[str]] = defaultdict(list)
    for qid, ok in last.items():
        if not ok:
            missed[question_chapter[qid]].append(qid)
    return dict(missed)


def extract_tutorials(contents: list[str], limit: int = MAX_TUTORIALS) -> list[str]:
    """Chemins des tutoriels cités par les lignes « Tutoriel : <chemin> » des leçons, sans doublon et sans le
    paramètre d'exercice (« algebre/suites?ex=ex2 » -> « algebre/suites ») : le parcours ouvre le chapitre entier."""
    seen: list[str] = []
    for content in contents:
        for link in TUTORIAL_LINE.findall(content or ""):
            path = link.split("?", 1)[0].strip("/")
            if path and path not in seen:
                seen.append(path)
                if len(seen) >= limit:
                    return seen
    return seen


def build_steps(
    *,
    lessons: list[dict],
    tutorials: list[str],
    missed: list[str],
    practiced: set[str],
    quizzes: list[dict],
    done: dict[str, object],
) -> list[dict]:
    """Étapes du parcours, dans l'ordre. `done` : étapes validées par l'élève (lesson, tutorial) -> date.
    L'entraînement est fait quand toutes les questions ratées ont été réussies à l'entraînement."""
    steps = [
        {"key": "lesson", "done": "lesson" in done, "lessons": lessons},
    ]
    if tutorials:
        steps.append({"key": "tutorial", "done": "tutorial" in done, "tutorials": tutorials})
    solved = [q for q in missed if q in practiced]
    steps.append(
        {
            "key": "practice",
            "done": bool(missed) and len(solved) == len(missed),
            "total": len(missed),
            "solved": len(solved),
        }
    )
    steps.append({"key": "quiz", "done": False, "quizzes": quizzes})
    return steps


def next_step(steps: list[dict]) -> str:
    return next((s["key"] for s in steps if not s["done"]), "quiz")


def plan_order(plan: dict) -> tuple:
    """Les chapitres avec le plus de questions ratées d'abord, puis ceux déjà commencés."""
    started = sum(1 for s in plan["steps"] if s["done"])
    return (-plan["missed_count"], -started, plan["chapter_title"])
