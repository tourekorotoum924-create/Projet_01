"""Progression dans les exercices guidés : reprise après un rechargement, suivi par l'enseignant.

Seuls les exercices du contenu (ex1, ex2, bronze…) sont suivis ; les exercices tirés au hasard
changent à chaque fois et ne laissent pas de trace. Le nombre d'étapes vient du contenu du serveur,
jamais du navigateur.
"""

from fastapi import HTTPException, status

from app.core.database import guided_progress_collection
from app.services.common import now, to_list
from app.services.guided_service import get_guide
from app.services.lesson_progress_service import complete_lessons_after_exercise


def _total_steps(path: str, problem_id: str) -> int | None:
    guide = get_guide(path)
    if guide is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Tutoriel introuvable")
    problem = next((p for p in guide["problems"] if p["id"] == problem_id), None)
    return len(problem["steps"]) if problem else None


async def save_progress(
    user_id: str, path: str, problem_id: str, steps_done: int, shown: int
) -> dict:
    total = _total_steps(path, problem_id)
    if total is None:
        return {"tracked": False}
    steps_done = max(0, min(steps_done, total))
    shown = max(0, min(shown, steps_done))
    current = now()
    previous = await guided_progress_collection.find_one(
        {"user_id": user_id, "path": path, "problem_id": problem_id}
    )
    completed = steps_done >= total or bool(previous and previous.get("completed"))
    update: dict = {
        "$set": {
            "steps_done": steps_done,
            "total_steps": total,
            "shown": shown,
            "completed": completed,
            "updated_at": current,
        },
        "$setOnInsert": {"created_at": current},
    }
    if steps_done >= total:
        # Exercice fini : nombre de fois, et réponses montrées lors de la meilleure réussite
        update["$inc"] = {"times_completed": 1}
        update["$min"] = {"best_shown": shown}
        if not (previous and previous.get("completed_at")):
            update["$set"]["completed_at"] = current
    await guided_progress_collection.update_one(
        {"user_id": user_id, "path": path, "problem_id": problem_id}, update, upsert=True
    )
    # Dernier exercice d'une leçon terminé : la leçon est validée
    lessons = (
        await complete_lessons_after_exercise(user_id, path, problem_id)
        if steps_done >= total
        else []
    )
    return {
        "tracked": True,
        "steps_done": steps_done,
        "total_steps": total,
        "completed": completed,
        "lessons_completed": lessons,
    }


async def chapter_progress(user_id: str, path: str) -> dict[str, dict]:
    """Progression de l'élève dans un chapitre, par exercice."""
    docs = await to_list(guided_progress_collection.find({"user_id": user_id, "path": path}))
    return {
        d["problem_id"]: {
            "steps_done": d.get("steps_done", 0),
            "total_steps": d.get("total_steps", 0),
            "completed": bool(d.get("completed")),
        }
        for d in docs
    }


async def summaries(user_ids: list[str]) -> dict[str, dict]:
    """Pour le tableau de bord d'une classe : exercices terminés, commencés, réponses montrées."""
    out = {uid: {"done": 0, "started": 0, "shown": 0, "last_at": None} for uid in user_ids}
    if not user_ids:
        return out
    for d in await to_list(guided_progress_collection.find({"user_id": {"$in": user_ids}})):
        row = out.get(d["user_id"])
        if row is None:
            continue
        if d.get("completed"):
            row["done"] += 1
            row["shown"] += d.get("best_shown", d.get("shown", 0))
        elif d.get("steps_done", 0) > 0:
            row["started"] += 1
        at = d.get("updated_at")
        if at and (row["last_at"] is None or at > row["last_at"]):
            row["last_at"] = at
    return out
