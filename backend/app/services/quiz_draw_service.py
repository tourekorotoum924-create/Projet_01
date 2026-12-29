"""Tirage des questions d'une tentative de quiz.

Quand un quiz fixe `questions_per_attempt` (par exemple 8) et que sa banque en compte davantage,
chaque tentative propose un tirage au hasard. Le tirage est enregistré au serveur : recharger la
page redonne les mêmes questions, et la correction porte exactement sur elles. Il est effacé
quand la tentative est corrigée (ou expire) : la tentative suivante en tire de nouvelles, en
évitant autant que possible celles de la tentative précédente.
"""

from random import SystemRandom

from app.core.database import questions_collection, quiz_draws_collection
from app.services.common import now, to_list

_random = SystemRandom()


async def _active_questions(quiz_id: str) -> list[dict]:
    cursor = questions_collection.find({"quiz_id": quiz_id, "active": {"$ne": False}})
    return sorted(await to_list(cursor), key=lambda q: q.get("order", 0))


def _pick(bank: list[dict], count: int, avoid: set[str]) -> list[dict]:
    """`count` questions au hasard, d'abord parmi celles qui n'étaient pas dans le tirage précédent."""
    fresh = [q for q in bank if str(q["_id"]) not in avoid]
    seen = [q for q in bank if str(q["_id"]) in avoid]
    _random.shuffle(fresh)
    _random.shuffle(seen)
    return (fresh + seen)[:count]


async def drawn_questions(user_id: str, quiz: dict) -> list[dict]:
    """Questions de la tentative en cours de cet élève (toutes, si le quiz ne tire pas au hasard)."""
    quiz_id = str(quiz["_id"])
    bank = await _active_questions(quiz_id)
    count = quiz.get("questions_per_attempt")
    if not count or len(bank) <= count:
        return bank

    by_id = {str(q["_id"]): q for q in bank}
    draw = await quiz_draws_collection.find_one({"user_id": user_id, "quiz_id": quiz_id})
    current = (draw or {}).get("question_ids") or []
    # Tirage en cours encore valable (aucune question retirée, même nombre demandé) : on le garde
    if len(current) == count and all(i in by_id for i in current):
        return [by_id[i] for i in current]

    avoid = set((draw or {}).get("previous_ids", []))
    chosen = _pick(bank, count, avoid)
    await quiz_draws_collection.update_one(
        {"user_id": user_id, "quiz_id": quiz_id},
        {"$set": {"question_ids": [str(q["_id"]) for q in chosen], "created_at": now()}},
        upsert=True,
    )
    return chosen


async def close_draw(user_id: str, quiz_id: str) -> None:
    """Tentative terminée : le prochain tirage évitera ces questions."""
    draw = await quiz_draws_collection.find_one({"user_id": user_id, "quiz_id": quiz_id})
    if draw:
        await quiz_draws_collection.update_one(
            {"_id": draw["_id"]},
            {"$set": {"question_ids": [], "previous_ids": draw.get("question_ids", [])}},
        )
