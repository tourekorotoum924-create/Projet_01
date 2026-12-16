"""
XP, badges et classements. Chaque gain est un événement unique par (utilisateur, type, objet) :
terminer deux fois la même leçon ou réussir deux fois le même quiz ne rapporte rien de plus.
Un incident ici ne doit jamais empêcher d'apprendre : les points sont accordés « au mieux ».
"""

import logging

from pymongo.errors import DuplicateKeyError

from app.core.database import (
    lesson_progress_collection,
    lessons_collection,
    user_badges_collection,
    users_collection,
    xp_events_collection,
)
from app.services.common import now, oid, to_list
from app.services.gamification_rules import (
    BADGE_BY_CODE,
    BADGES,
    XP_POINTS,
    Stats,
    earned_badges,
    level_for,
    period_start,
)

logger = logging.getLogger("app.gamification")


async def _award(user_id: str, kind: str, ref_id: str, meta: dict | None = None) -> bool:
    """Retourne True si l'événement est nouveau."""
    try:
        await xp_events_collection.insert_one(
            {
                "user_id": user_id,
                "kind": kind,
                "ref_id": ref_id,
                "points": XP_POINTS[kind],
                "meta": meta or {},
                "created_at": now(),
            }
        )
        return True
    except DuplicateKeyError:
        return False


async def get_stats(user_id: str) -> Stats:
    events = await to_list(xp_events_collection.find({"user_id": user_id}))
    return Stats(
        xp=sum(e["points"] for e in events),
        lessons=sum(1 for e in events if e["kind"] == "lesson"),
        quizzes=sum(1 for e in events if e["kind"] == "quiz"),
        perfect_quizzes=sum(
            1 for e in events if e["kind"] == "quiz" and e.get("meta", {}).get("percentage", 0) >= 100
        ),
        modules=sum(1 for e in events if e["kind"] == "module"),
        courses=sum(1 for e in events if e["kind"] == "course"),
        active_days=len({e["created_at"].date() for e in events}),
    )


async def _grant_badges(user_id: str) -> list[str]:
    """Attribue les badges mérités ; retourne les codes obtenus à l'instant."""
    stats = await get_stats(user_id)
    new: list[str] = []
    for code in earned_badges(stats):
        try:
            await user_badges_collection.insert_one(
                {"user_id": user_id, "badge": code, "awarded_at": now()}
            )
            new.append(code)
        except DuplicateKeyError:
            pass
    return new


async def _module_completed(user_id: str, module_id: str) -> bool:
    lesson_ids = [str(x["_id"]) async for x in lessons_collection.find({"module_id": module_id}, {"_id": 1})]
    if not lesson_ids:
        return False
    done = await lesson_progress_collection.count_documents(
        {"user_id": user_id, "lesson_id": {"$in": lesson_ids}}
    )
    return done >= len(lesson_ids)


async def on_lesson_completed(user_id: str, lesson_id: str, module_id: str) -> None:
    try:
        await _award(user_id, "lesson", lesson_id)
        if await _module_completed(user_id, module_id):
            await _award(user_id, "module", module_id)
        await _grant_badges(user_id)
    except Exception:
        logger.exception("gamification: échec sur leçon terminée")


async def on_quiz_passed(user_id: str, quiz_id: str, percentage: float) -> None:
    try:
        await _award(user_id, "quiz", quiz_id, {"percentage": percentage})
        await _grant_badges(user_id)
    except Exception:
        logger.exception("gamification: échec sur quiz réussi")


async def on_course_completed(user_id: str, course_id: str) -> None:
    try:
        await _award(user_id, "course", course_id)
        await _grant_badges(user_id)
    except Exception:
        logger.exception("gamification: échec sur cours terminé")


async def _rank_of(user_id: str, xp: int) -> int:
    """Rang général : 1 + nombre d'utilisateurs ayant strictement plus d'XP."""
    pipeline = [
        {"$group": {"_id": "$user_id", "xp": {"$sum": "$points"}}},
        {"$match": {"xp": {"$gt": xp}}},
        {"$count": "n"},
    ]
    rows = await to_list(await xp_events_collection.aggregate(pipeline))
    return 1 + (rows[0]["n"] if rows else 0)


async def get_profile(user_id: str) -> dict:
    stats = await get_stats(user_id)
    owned = {
        b["badge"]: b["awarded_at"] async for b in user_badges_collection.find({"user_id": user_id})
    }
    return {
        "xp": stats.xp,
        "level": level_for(stats.xp),
        "rank": await _rank_of(user_id, stats.xp) if stats.xp else None,
        "stats": {
            "lessons": stats.lessons,
            "quizzes": stats.quizzes,
            "modules": stats.modules,
            "courses": stats.courses,
            "active_days": stats.active_days,
        },
        "badges": [
            {
                "code": b.code,
                "name": b.name,
                "description": b.description,
                "earned": b.code in owned,
                "awarded_at": owned.get(b.code),
            }
            for b in BADGES
        ],
    }


async def get_leaderboard(period: str, user_id: str, limit: int = 20) -> dict:
    since = period_start(period)  # ValueError si période inconnue
    match = {"created_at": {"$gte": since}} if since else {}
    pipeline = [
        {"$match": match},
        {"$group": {"_id": "$user_id", "xp": {"$sum": "$points"}}},
        {"$match": {"xp": {"$gt": 0}}},
        {"$sort": {"xp": -1, "_id": 1}},
    ]
    rows = await to_list(await xp_events_collection.aggregate(pipeline))

    async def name_of(uid: str) -> str:
        user = await users_collection.find_one({"_id": oid(uid, "user id")}, {"username": 1, "active": 1})
        return user["username"] if user else "—"

    entries = []
    mine = None
    for position, row in enumerate(rows, start=1):
        if position <= limit:
            entries.append(
                {
                    "rank": position,
                    "username": await name_of(row["_id"]),
                    "xp": row["xp"],
                    "level": level_for(row["xp"])["name"],
                    "is_me": row["_id"] == user_id,
                }
            )
        if row["_id"] == user_id:
            mine = {"rank": position, "xp": row["xp"]}
    return {"period": period, "entries": entries, "me": mine}


__all__ = [
    "BADGE_BY_CODE",
    "get_leaderboard",
    "get_profile",
    "get_stats",
    "on_course_completed",
    "on_lesson_completed",
    "on_quiz_passed",
]
