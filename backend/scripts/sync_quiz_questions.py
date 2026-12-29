"""Met à jour les quiz d'un cours DÉJÀ chargé : questions nouvelles et nombre de questions tirées.

`seed_course` ignore un cours qui existe déjà : ce script complète ses quiz, sans rien effacer
ni modifier. Une question est reconnue à son énoncé ; une question déjà présente est laissée telle quelle.

Usage (depuis backend/, ou dans le conteneur : docker compose exec api python -m …) :
    python -m scripts.sync_quiz_questions <arithmetique|algebre|…|all> [--dry-run]
"""

import asyncio
import sys

from scripts.data.common import QUESTIONS_PER_ATTEMPT
from scripts.seed_course import COURSES, load


async def sync_one(data, dry_run: bool) -> int:
    from app.core.database import (
        courses_collection,
        lessons_collection,
        modules_collection,
        questions_collection,
        quizzes_collection,
    )
    from app.schemas.question import QuestionCreate
    from app.services.question_service import create_question

    title = data.COURSE["title"]
    course = await courses_collection.find_one({"title": title})
    if not course:
        print(f"  absent (lancer d'abord seed_course) : {title}")
        return 0
    added = 0
    for module in data.MODULES:
        found = await modules_collection.find_one(
            {"course_id": str(course["_id"]), "title": module["title"]}
        )
        if not found:
            print(f"  chapitre introuvable, ignoré : {module['title']}")
            continue
        lesson_ids = [
            str(le["_id"])
            async for le in lessons_collection.find({"module_id": str(found["_id"])}, {"_id": 1})
        ]
        quiz = await quizzes_collection.find_one(
            {"lesson_id": {"$in": lesson_ids}, "title": module["quiz"]["title"]}
        )
        if not quiz:
            print(f"  quiz introuvable, ignoré : {module['quiz']['title']}")
            continue
        quiz_id = str(quiz["_id"])
        per_attempt = module["quiz"].get("questions_per_attempt", QUESTIONS_PER_ATTEMPT)
        if quiz.get("questions_per_attempt") != per_attempt:
            print(f"  ~ {module['quiz']['title']} : {per_attempt} questions tirées par tentative")
            if not dry_run:
                await quizzes_collection.update_one(
                    {"_id": quiz["_id"]}, {"$set": {"questions_per_attempt": per_attempt}}
                )
        existing = {
            q["question"].strip()
            async for q in questions_collection.find(
                {"quiz_id": quiz_id}, {"question": 1, "order": 1}
            )
        }
        last = await questions_collection.find_one({"quiz_id": quiz_id}, sort=[("order", -1)])
        order = (last["order"] if last else 0) + 1
        for q in module["quiz"]["questions"]:
            if q["question"].strip() in existing:
                continue
            print(f"  + {module['quiz']['title']} : {q['question']}")
            if not dry_run:
                await create_question(
                    QuestionCreate(
                        quiz_id=quiz_id,
                        question=q["question"],
                        kind=q.get("kind", "choice"),
                        options=q.get("options", []),
                        correct_answer=q["answer"],
                        explanation=q.get("explanation"),
                        points=1,
                        order=order,
                    )
                )
            order += 1
            added += 1
    return added


async def main(slugs: list[str], dry_run: bool) -> int:
    from app.core.database import close_database

    try:
        total = 0
        for slug in slugs:
            data = load(slug)
            problems = data.validate()
            if problems:
                print(f"{slug} : données invalides, rien n'est ajouté")
                for p in problems:
                    print(f"    - {p}")
                return 1
            total += await sync_one(data, dry_run)
        verb = "à ajouter" if dry_run else "ajoutée(s)"
        print(f"{total} question(s) {verb}.")
        return 0
    finally:
        await close_database()


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1 or (args[0] != "all" and args[0] not in COURSES):
        print(
            "Usage : python -m scripts.sync_quiz_questions <"
            + "|".join(COURSES)
            + "|all> [--dry-run]"
        )
        raise SystemExit(2)
    chosen = list(COURSES) if args[0] == "all" else [args[0]]
    raise SystemExit(asyncio.run(main(chosen, "--dry-run" in sys.argv)))
