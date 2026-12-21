"""
Brouillons des élèves.

Un document par (élève, question) pour le brouillon en cours (attempt_id = None).
Quand l'élève envoie ses réponses, ses brouillons du quiz sont recopiés et figés avec
l'identifiant de la tentative : l'enseignant voit la démarche telle qu'elle était à l'envoi,
même si l'élève modifie son brouillon ensuite.
"""

import logging

from bson import ObjectId
from pymongo.errors import BulkWriteError

from app.core.database import drafts_collection, questions_collection, users_collection
from app.services.access_service import course_id_for_quiz
from app.services.common import not_found, now, oid, to_list

logger = logging.getLogger(__name__)


async def question_context(question_id: str) -> dict:
    """Quiz et cours de la question (pour vérifier les droits avant d'écrire ou de lire)."""
    question = await questions_collection.find_one({"_id": oid(question_id, "question id")})
    if not question or question.get("active") is False:
        raise not_found("Question")
    quiz_id = str(question["quiz_id"])
    return {
        "question_id": str(question["_id"]),
        "quiz_id": quiz_id,
        "course_id": await course_id_for_quiz(quiz_id),
    }


def _public(doc: dict) -> dict:
    return {
        "question_id": doc["question_id"],
        "quiz_id": doc["quiz_id"],
        "data": doc.get("data", {}),
        "updated_at": doc["updated_at"],
        "attempt_id": doc.get("attempt_id"),
        "submitted_at": doc.get("submitted_at"),
    }


async def save_draft(user_id: str, context: dict, data: dict) -> dict:
    """Enregistre le brouillon en cours. Un brouillon vidé est supprimé."""
    filtre = {"user_id": user_id, "question_id": context["question_id"], "attempt_id": None}
    if not data.get("elements"):
        await drafts_collection.delete_one(filtre)
        return {"question_id": context["question_id"], "updated_at": None}

    current = now()
    await drafts_collection.update_one(
        filtre,
        {
            "$set": {
                "quiz_id": context["quiz_id"],
                "course_id": context["course_id"],
                "data": data,
                "updated_at": current,
            },
            "$setOnInsert": {"created_at": current},
        },
        upsert=True,
    )
    return {"question_id": context["question_id"], "updated_at": current}


async def get_my_draft(user_id: str, question_id: str) -> dict | None:
    doc = await drafts_collection.find_one(
        {"user_id": user_id, "question_id": question_id, "attempt_id": None}
    )
    return _public(doc) if doc else None


async def list_my_drafts(user_id: str, quiz_id: str) -> list[dict]:
    cursor = drafts_collection.find({"user_id": user_id, "quiz_id": quiz_id, "attempt_id": None})
    return [_public(d) for d in await to_list(cursor)]


async def snapshot_drafts(user_id: str, quiz_id: str, attempt_id: str) -> int:
    """Fige les brouillons du quiz au moment de l'envoi des réponses. Renvoie le nombre copié."""
    live = await to_list(
        drafts_collection.find({"user_id": user_id, "quiz_id": quiz_id, "attempt_id": None})
    )
    if not live:
        return 0
    current = now()
    copies = [
        {
            **{k: v for k, v in d.items() if k != "_id"},
            "attempt_id": attempt_id,
            "submitted_at": current,
        }
        for d in live
    ]
    try:
        await drafts_collection.insert_many(copies, ordered=False)
    except BulkWriteError:
        logger.info("Brouillons déjà figés pour la tentative %s", attempt_id)
    return len(copies)


async def list_students_with_drafts(quiz_id: str) -> list[dict]:
    """Pour l'enseignant : les élèves qui ont un brouillon sur ce quiz (sans le contenu)."""
    docs = await to_list(drafts_collection.find({"quiz_id": quiz_id}, {"data": 0}))
    par_eleve: dict[str, dict] = {}
    for d in docs:
        eleve = par_eleve.setdefault(
            d["user_id"], {"questions": set(), "attempts": set(), "updated_at": d["updated_at"]}
        )
        if d.get("attempt_id"):
            eleve["attempts"].add(d["attempt_id"])
        else:
            eleve["questions"].add(d["question_id"])
        eleve["updated_at"] = max(eleve["updated_at"], d.get("submitted_at") or d["updated_at"])

    ids = [ObjectId(u) for u in par_eleve if ObjectId.is_valid(u)]
    noms = {
        str(u["_id"]): u.get("username")
        for u in await to_list(users_collection.find({"_id": {"$in": ids}}, {"username": 1}))
    }
    resume = [
        {
            "user_id": user_id,
            "username": noms.get(user_id),
            "questions": len(e["questions"]),
            "attempts": len(e["attempts"]),
            "updated_at": e["updated_at"],
        }
        for user_id, e in par_eleve.items()
    ]
    return sorted(resume, key=lambda r: r["updated_at"], reverse=True)


async def student_drafts(quiz_id: str, user_id: str) -> list[dict]:
    """Pour l'enseignant : brouillons en cours et copies figées d'un élève sur ce quiz."""
    cursor = drafts_collection.find({"quiz_id": quiz_id, "user_id": user_id}).sort("updated_at", 1)
    return [_public(d) for d in await to_list(cursor)]
