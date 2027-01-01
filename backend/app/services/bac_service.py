"""Banque de sujets de bac : sujets complets (exercices + problème, barème sur 20) avec corrigés.

Le contenu vient de app/data/bac_subjects.json, produit par le frontend (`npm run export:bac`, depuis
frontend/src/features/bac/content). Il n'est jamais dans les fichiers publics du site.

Accès payant : la banque est vendue comme un cours du catalogue (le « Pass Bac »), repéré par
product = "bac_bank" (créé par scripts/seed_bac_bank.py). Les trois formules de la page Tarifs ouvrent
les sujets : l'achat de la banque, l'abonnement mensuel en cours, ou la licence d'une école qui inclut la
banque ; les formateurs et administrateurs aussi. L'abonné et l'élève sous licence n'ont pas à s'inscrire
au cours : l'accès suit l'abonnement ou la licence. La liste des sujets
(titres, notions, barème) reste visible de tous les comptes connectés, pour savoir ce que l'on achète.

Mode examen : le début est enregistré au serveur (le chronomètre continue si l'élève ferme la page) ;
à la fin, l'élève note chaque question avec le corrigé et le barème, et la note sur 20 est conservée.
"""

import json
from datetime import timedelta
from functools import cache
from pathlib import Path

from fastapi import HTTPException, status

from app.core.database import bac_exams_collection, courses_collection, enrollments_collection
from app.services.access_service import is_instructor
from app.services.common import now
from app.services.licence import licence_covers
from app.services.subscription_service import ensure_access_valid, has_active_subscription

DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "bac_subjects.json"
PRODUCT = "bac_bank"
# Marge accordée après la durée officielle avant qu'une copie ne soit considérée « hors délai »
GRACE = timedelta(minutes=5)


@cache
def _all() -> dict[str, dict]:
    if not DATA_FILE.exists():
        return {}
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


def subject_count() -> int:
    return len(_all())


def get_subject(subject_id: str) -> dict | None:
    return _all().get(subject_id)


def question_points(subject: dict) -> dict[str, float]:
    """Barème de chaque question, par clé « partie.question » (ex. « 0.1.a »)."""
    return {
        f"{i}.{q['n']}": q["points"]
        for i, part in enumerate(subject["parts"])
        for q in part["questions"]
    }


def summary(subject: dict) -> dict:
    """Ce que tout compte connecté peut voir : pas d'énoncé ni de corrigé."""
    notions = sorted(
        {n for part in subject["parts"] for q in part["questions"] for n in q["notions"]}
    )
    return {
        "id": subject["id"],
        "number": subject["number"],
        "title": subject["title"],
        "duration_min": subject["durationMin"],
        "level": subject["level"],
        "notions": notions,
        "parts": [
            {
                "title": p["title"],
                "points": p["points"],
                "notions": sorted({n for q in p["questions"] for n in q["notions"]}),
            }
            for p in subject["parts"]
        ],
    }


async def bank_course() -> dict | None:
    return await courses_collection.find_one({"product": PRODUCT, "active": True})


async def has_access(payload: dict) -> bool:
    if is_instructor(payload):
        return True
    course = await bank_course()
    if not course:
        return False
    user_id, course_id = str(payload["sub"]), str(course["_id"])
    # Abonnement en cours ou licence de l'école : les sujets s'ouvrent sans inscription
    if await has_active_subscription(user_id) or await licence_covers(user_id, course_id):
        return True
    enrollment = await enrollments_collection.find_one({"user_id": user_id, "course_id": course_id})
    if not enrollment:
        return False
    try:
        await ensure_access_valid(enrollment, course)
    except HTTPException:
        return False
    return True


async def ensure_access(payload: dict) -> None:
    if not await has_access(payload):
        raise HTTPException(
            status_code=status.HTTP_402_PAYMENT_REQUIRED, detail="Bac subjects require the bank"
        )


def _require(subject_id: str) -> dict:
    subject = get_subject(subject_id)
    if subject is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sujet introuvable")
    return subject


async def bank_overview(payload: dict) -> dict:
    """Liste des sujets, accès de l'élève, cours à acheter, et ses meilleures notes."""
    course = await bank_course()
    user_id = str(payload["sub"])
    best: dict[str, dict] = {}
    async for exam in bac_exams_collection.find({"user_id": user_id}):
        sid = exam["subject_id"]
        if exam.get("finished_at") is None:
            best.setdefault(sid, {"best": None, "attempts": 0})["in_progress"] = True
            continue
        row = best.setdefault(sid, {"best": None, "attempts": 0})
        row["attempts"] += 1
        if row["best"] is None or exam["total"] > row["best"]:
            row["best"] = exam["total"]
    subjects = [
        {**summary(s), "result": best.get(s["id"])}
        for s in sorted(_all().values(), key=lambda s: s["number"])
    ]
    return {
        "access": await has_access(payload),
        "course_id": str(course["_id"]) if course else None,
        "price": course.get("price", 0) if course else None,
        "subjects": subjects,
    }


async def read_subject(subject_id: str, payload: dict) -> dict:
    subject = _require(subject_id)
    await ensure_access(payload)
    return subject


def _exam_out(exam: dict, subject: dict) -> dict:
    deadline = exam["started_at"] + timedelta(minutes=subject["durationMin"])
    return {
        "id": str(exam["_id"]),
        "subject_id": exam["subject_id"],
        "started_at": exam["started_at"],
        "deadline": deadline,
        # Copie rendue : le chronomètre est arrêté, il reste à la noter
        "ended_at": exam.get("ended_at"),
        "finished_at": exam.get("finished_at"),
        "total": exam.get("total"),
        "late": exam.get("late", False),
    }


async def start_exam(subject_id: str, payload: dict) -> dict:
    """Commence (ou reprend) l'examen : une seule copie en cours par sujet."""
    subject = _require(subject_id)
    await ensure_access(payload)
    user_id = str(payload["sub"])
    current = await bac_exams_collection.find_one(
        {"user_id": user_id, "subject_id": subject_id, "finished_at": None}
    )
    if current:
        return _exam_out(current, subject)
    doc = {"user_id": user_id, "subject_id": subject_id, "started_at": now(), "finished_at": None}
    result = await bac_exams_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return _exam_out(doc, subject)


async def end_exam(subject_id: str, payload: dict) -> dict:
    """L'élève pose son stylo : l'heure de fin est celle de ce clic, pas celle de l'auto-correction.
    Un second appel ne change rien."""
    subject = _require(subject_id)
    await ensure_access(payload)
    key = {"user_id": str(payload["sub"]), "subject_id": subject_id, "finished_at": None}
    await bac_exams_collection.update_one({**key, "ended_at": None}, {"$set": {"ended_at": now()}})
    exam = await bac_exams_collection.find_one(key)
    if not exam:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Aucun examen en cours")
    return _exam_out(exam, subject)


async def finish_exam(subject_id: str, scores: dict[str, float], payload: dict) -> dict:
    """Auto-évaluation : une note par question, bornée par son barème ; total sur 20."""
    subject = _require(subject_id)
    await ensure_access(payload)
    user_id = str(payload["sub"])
    exam = await bac_exams_collection.find_one(
        {"user_id": user_id, "subject_id": subject_id, "finished_at": None}
    )
    if not exam:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Aucun examen en cours")
    barem = question_points(subject)
    unknown = set(scores) - set(barem)
    if unknown:
        raise HTTPException(status_code=422, detail=f"Questions inconnues : {sorted(unknown)[:3]}")
    clean = {}
    for key, max_points in barem.items():
        value = float(scores.get(key, 0))
        if value < 0 or value > max_points:
            raise HTTPException(status_code=422, detail=f"Note hors barème pour {key}")
        clean[key] = value
    total = round(sum(clean.values()) * 4) / 4  # au quart de point
    finished = now()
    # Le temps passé à se corriger ne compte pas dans l'épreuve
    ended = exam.get("ended_at") or finished
    late = ended > exam["started_at"] + timedelta(minutes=subject["durationMin"]) + GRACE
    await bac_exams_collection.update_one(
        {"_id": exam["_id"]},
        {"$set": {"finished_at": finished, "scores": clean, "total": total, "late": late}},
    )
    exam.update(finished_at=finished, total=total, late=late)
    return _exam_out(exam, subject)


async def current_exam(subject_id: str, payload: dict) -> dict | None:
    subject = _require(subject_id)
    exam = await bac_exams_collection.find_one(
        {"user_id": str(payload["sub"]), "subject_id": subject_id, "finished_at": None}
    )
    return _exam_out(exam, subject) if exam else None


async def abandon_exam(subject_id: str, payload: dict) -> None:
    """Abandonner la copie en cours (aucune note enregistrée)."""
    _require(subject_id)
    await bac_exams_collection.delete_one(
        {"user_id": str(payload["sub"]), "subject_id": subject_id, "finished_at": None}
    )
