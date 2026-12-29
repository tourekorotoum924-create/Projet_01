"""
Charge un ou plusieurs cours de mathématiques dans la base.

    python -m scripts.seed_course --list
    python -m scripts.seed_course --dry-run                          # contrôle tous les cours, sans base
    python -m scripts.seed_course algebre prof@exemple.com           # un cours, en brouillon
    python -m scripts.seed_course all prof@exemple.com --publish     # les cinq cours, publiés
    docker compose exec api python -m scripts.seed_course all prof@exemple.com

Le compte doit exister et être formateur ou administrateur (voir scripts/set_role.py).
Un cours que ce formateur possède déjà (même titre) est ignoré : on peut relancer sans danger.
Pour modifier une leçon après coup, utilise l'Espace formateur (bouton « Modifier »).
"""

import asyncio
import importlib
import sys

from scripts.data.common import QUESTIONS_PER_ATTEMPT

COURSES = {
    "arithmetique": "scripts.data.arithmetique_terminale_c.course",
    "algebre": "scripts.data.algebre_terminale_c.course",
    "analyse": "scripts.data.analyse_terminale_c.course",
    "geometrie": "scripts.data.geometrie_terminale_c.course",
    "concours": "scripts.data.concours_grandes_ecoles.course",
}


def load(slug: str):
    return importlib.import_module(COURSES[slug])


async def seed_one(data, instructor_id: str, publish: bool) -> bool:
    from app.core.database import courses_collection
    from app.schemas.course import CourseCreate
    from app.schemas.lesson import LessonCreate
    from app.schemas.module import ModuleCreate
    from app.schemas.question import QuestionCreate
    from app.schemas.quiz import QuizCreate
    from app.services.course_service import activate_course, create_course
    from app.services.lesson_service import create_lesson
    from app.services.module_service import create_module
    from app.services.question_service import create_question
    from app.services.quiz_service import create_quiz

    course_data, modules = data.COURSE, data.MODULES
    if await courses_collection.find_one({"title": course_data["title"], "instructor_id": instructor_id}):
        print(f"  ignoré (existe déjà) : {course_data['title']}")
        return False

    course = await create_course(CourseCreate(**course_data, instructor_id=instructor_id))
    lessons_count = questions_count = 0
    for order, module in enumerate(modules, start=1):
        created_module = await create_module(
            ModuleCreate(
                title=module["title"],
                description=module["description"],
                course_id=course["id"],
                order=order,
            )
        )
        last_lesson_id = ""
        for lesson in module["lessons"]:
            created = await create_lesson(
                LessonCreate(
                    module_id=created_module["id"],
                    title=lesson["title"],
                    content=lesson["content"].strip(),
                    video_url=lesson.get("video_url"),
                    duration=lesson["duration"],
                )
            )
            last_lesson_id = created["id"]
            lessons_count += 1

        # Le quiz du chapitre est rattaché à sa dernière leçon
        qz = module["quiz"]
        quiz_id = await create_quiz(
            QuizCreate(
                lesson_id=last_lesson_id,
                title=qz["title"],
                description=qz["description"],
                passing_score=qz["passing_score"],
                time_limit=qz["time_limit"],
                max_attempts=qz["max_attempts"],
                # 8 questions tirées au hasard par tentative (toutes si la banque en a moins)
                questions_per_attempt=qz.get("questions_per_attempt", QUESTIONS_PER_ATTEMPT),
            )
        )
        for position, q in enumerate(qz["questions"], start=1):
            await create_question(
                QuestionCreate(
                    quiz_id=quiz_id,
                    question=q["question"],
                    kind=q.get("kind", "choice"),
                    options=q.get("options", []),
                    correct_answer=q["answer"],
                    explanation=q.get("explanation"),
                    points=1,
                    order=position,
                )
            )
            questions_count += 1

    if publish:
        await activate_course(course["id"])
    state = "publié" if publish else "brouillon"
    print(f"  créé ({state}) : {course_data['title']} : {len(modules)} chapitres, {lessons_count} leçons, {questions_count} questions")
    return True


async def seed(slugs: list[str], email: str, publish: bool) -> int:
    from app.core.database import close_database, users_collection

    try:
        user = await users_collection.find_one({"email": email.strip().lower()})
        if not user:
            print("Aucun compte avec cet e-mail : la personne doit d'abord s'inscrire.")
            return 1
        if user.get("role") not in ("instructor", "admin"):
            print("Ce compte n'est ni formateur ni administrateur.")
            print(f"  python -m scripts.set_role {email} instructor")
            return 1
        for slug in slugs:
            await seed_one(load(slug), str(user["_id"]), publish)
        return 0
    finally:
        await close_database()


def check_all(slugs: list[str]) -> int:
    bad = 0
    for slug in slugs:
        data = load(slug)
        problems = data.validate()
        lessons = sum(len(m["lessons"]) for m in data.MODULES)
        questions = sum(len(m["quiz"]["questions"]) for m in data.MODULES)
        status = "OK" if not problems else "INVALIDE"
        print(f"{status:9} {slug:13} {data.COURSE['title']} ({len(data.MODULES)} chapitres, {lessons} leçons, {questions} questions)")
        for p in problems:
            print(f"    - {p}")
        bad += bool(problems)
    return 1 if bad else 0


def main(argv: list[str]) -> int:
    if "--list" in argv:
        for slug in COURSES:
            print(f"{slug:13} {load(slug).COURSE['title']}")
        return 0
    if "--dry-run" in argv:
        return check_all(list(COURSES))

    args = [a for a in argv if not a.startswith("--")]
    if len(args) != 2 or (args[0] != "all" and args[0] not in COURSES):
        print("Usage : python -m scripts.seed_course <" + "|".join(COURSES) + "|all> <email_du_formateur> [--publish]")
        return 2
    slugs = list(COURSES) if args[0] == "all" else [args[0]]
    if check_all(slugs):
        print("Données invalides : rien n'a été chargé.")
        return 1
    return asyncio.run(seed(slugs, args[1], publish="--publish" in argv))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
