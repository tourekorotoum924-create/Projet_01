"""
Validation des leçons ; le calcul de progression est dans progress_service.

Une leçon se valide selon ce qu'elle demande :
- une leçon d'exercices (lignes « Tutoriel : <chapitre>?ex=<exercice> » vers des exercices guidés) est validée
  quand l'élève a terminé tous ces exercices : le serveur le vérifie, et la valide de lui-même dès le dernier
  exercice terminé (guided_progress_service) ;
- une leçon à lire est validée par le site quand l'élève en a atteint la fin, après un temps de lecture minimal
  (`reading_seconds`). Le serveur ne peut pas prouver une lecture : il ne vérifie que l'inscription.
"""

import math
import re

from fastapi import HTTPException, status

from app.core.database import (
    enrollments_collection,
    guided_progress_collection,
    lesson_progress_collection,
    lessons_collection,
    modules_collection,
)
from app.services.access_service import get_course_doc
from app.services.common import not_found, now, oid, to_list
from app.services.gamification_service import on_lesson_completed
from app.services.guided_service import get_guide
from app.services.progress_service import refresh_progress
from app.services.remediation import TUTORIAL_LINE
from app.services.subscription_service import ensure_access_valid

# Lecture : 200 mots par minute ; on exige le tiers de ce temps, entre 15 s et 90 s
WORDS_PER_MINUTE = 200
MIN_READING_SECONDS = 15
MAX_READING_SECONDS = 90


def required_exercises(content: str | None) -> list[tuple[str, str]]:
    """Exercices guidés cités par la leçon (chapitre, exercice), dans l'ordre et sans doublon.
    Seuls comptent ceux qui existent : un lien vers un tutoriel sans suivi ne bloque pas la leçon."""
    found: list[tuple[str, str]] = []
    for link in TUTORIAL_LINE.findall(content or ""):
        path, _, query = link.partition("?")
        match = re.fullmatch(r"ex=([a-z0-9-]+)", query)
        guide = get_guide(path.strip("/")) if match else None
        if not guide or not match:
            continue
        key = (guide["path"], match.group(1))
        if key not in found and any(p["id"] == key[1] for p in guide["problems"]):
            found.append(key)
    return found


def reading_seconds(content: str | None) -> int:
    """Temps minimal passé sur une leçon à lire avant de la valider."""
    words = len(re.findall(r"\w+", content or ""))
    seconds = math.ceil(words / WORDS_PER_MINUTE * 60 / 3)
    return max(MIN_READING_SECONDS, min(MAX_READING_SECONDS, seconds))


async def _context(user_id: str, lesson_id: str) -> tuple[dict, dict, str]:
    """(leçon, inscription, cours) ; refuse qui n'est pas inscrit ou n'a plus accès."""
    lesson = await lessons_collection.find_one({"_id": oid(lesson_id, "lesson id")})
    if not lesson:
        raise not_found("Lesson")
    module = await modules_collection.find_one({"_id": oid(str(lesson["module_id"]), "module id")})
    if not module:
        raise not_found("Module")
    course_id = str(module["course_id"])
    # Seule une personne inscrite au cours peut faire avancer sa progression
    enrollment = await enrollments_collection.find_one({"user_id": user_id, "course_id": course_id})
    if not enrollment:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not enrolled")
    await ensure_access_valid(enrollment, await get_course_doc(course_id))
    return lesson, enrollment, course_id


async def _exercises_done(user_id: str, exercises: list[tuple[str, str]]) -> set[tuple[str, str]]:
    if not exercises:
        return set()
    docs = await to_list(
        guided_progress_collection.find(
            {
                "user_id": user_id,
                "path": {"$in": sorted({p for p, _ in exercises})},
                "completed": True,
            },
            {"path": 1, "problem_id": 1},
        )
    )
    return {(d["path"], d["problem_id"]) for d in docs} & set(exercises)


async def _record(user_id: str, lesson: dict, enrollment: dict, course_id: str) -> dict:
    enrollment_id = str(enrollment["_id"])
    # Idempotent : valider deux fois la même leçon ne change rien
    result = await lesson_progress_collection.update_one(
        {"enrollment_id": enrollment_id, "lesson_id": str(lesson["_id"])},
        {"$setOnInsert": {"user_id": user_id, "course_id": course_id, "completed_at": now()}},
        upsert=True,
    )
    if result.upserted_id is not None:
        await on_lesson_completed(user_id, str(lesson["_id"]), str(lesson["module_id"]))
    stats = await refresh_progress(enrollment_id)
    return {"success": True, **stats}


async def mark_lesson_completed(user_id: str, lesson_id: str) -> dict:
    lesson, enrollment, course_id = await _context(user_id, lesson_id)
    exercises = required_exercises(lesson.get("content"))
    if exercises:
        done = await _exercises_done(user_id, exercises)
        if len(done) < len(exercises):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    "Termine d'abord les exercices guidés de cette leçon "
                    f"({len(done)} sur {len(exercises)}) : elle sera validée automatiquement."
                ),
            )
    return await _record(user_id, lesson, enrollment, course_id)


async def lesson_status(user_id: str, lesson_id: str) -> dict:
    """
    Où en est l'élève sur une leçon, et ce qui la validera. Une leçon d'exercices dont tous les exercices
    sont déjà faits (avant l'ouverture de la page, ou avant cette règle) est validée au passage.
    """
    lesson, enrollment, course_id = await _context(user_id, lesson_id)
    exercises = required_exercises(lesson.get("content"))
    done = await _exercises_done(user_id, exercises)
    completed = bool(
        await lesson_progress_collection.find_one(
            {"enrollment_id": str(enrollment["_id"]), "lesson_id": lesson_id}, {"_id": 1}
        )
    )
    progress = None
    if exercises and not completed and len(done) == len(exercises):
        progress = (await _record(user_id, lesson, enrollment, course_id))["progress"]
        completed = True
    return {
        "completed": completed,
        "mode": "exercises" if exercises else "reading",
        "reading_seconds": reading_seconds(lesson.get("content")),
        "exercises": [
            {
                "path": path,
                "problem_id": pid,
                "label": next(p["label"] for p in get_guide(path)["problems"] if p["id"] == pid),
                "completed": (path, pid) in done,
            }
            for path, pid in exercises
        ],
        "progress": progress,
    }


async def complete_lessons_after_exercise(user_id: str, path: str, problem_id: str) -> list[str]:
    """
    Un exercice guidé vient d'être terminé : valide les leçons de l'élève qui le citent et dont tous les
    exercices sont faits. Rend les leçons validées. Les leçons d'un cours auquel il n'est pas inscrit,
    ou dont l'accès a expiré, sont ignorées.
    """
    pattern = re.escape(f"Tutoriel : {path}?ex={problem_id}") + r"(?![\w-])"
    validated: list[str] = []
    for lesson in await to_list(lessons_collection.find({"content": {"$regex": pattern}})):
        lesson_id = str(lesson["_id"])
        try:
            _, enrollment, course_id = await _context(user_id, lesson_id)
        except HTTPException:
            continue
        exercises = required_exercises(lesson.get("content"))
        if exercises and len(await _exercises_done(user_id, exercises)) == len(exercises):
            await _record(user_id, lesson, enrollment, course_id)
            validated.append(lesson_id)
    return validated
