"""
Charge le cours « Arithmétique dans ℤ : Terminale C » dans la base :
8 chapitres, 38 leçons, 8 quiz (dont l'examen final chronométré).

    python -m scripts.seed_arithmetique --dry-run                    # contrôle les données, sans base
    python -m scripts.seed_arithmetique prof@exemple.com             # crée le cours en brouillon
    python -m scripts.seed_arithmetique prof@exemple.com --publish   # et l'active tout de suite
    docker compose exec api python -m scripts.seed_arithmetique prof@exemple.com

Le compte doit exister et être formateur ou administrateur (voir scripts/set_role.py).
Le cours est créé au nom de ce compte, qui pourra le modifier dans l'Espace formateur.
Refuse de s'exécuter si ce formateur a déjà un cours du même titre.

Les corrections de texte des leçons faites ensuite dans scripts/data s'appliquent à un cours déjà en base
avec scripts/update_lesson_text.py. Pour ajouter les vidéos, renseigne `video_url` dans
scripts/data/arithmetique_terminale_c/chapitre*.py, supprime le cours puis relance le script.
"""

import asyncio
import sys

from scripts.data.arithmetique_terminale_c.course import COURSE, MODULES, validate
from scripts.data.common import QUESTIONS_PER_ATTEMPT


async def seed(email: str, publish: bool) -> int:
    # Les imports de l'application sont ici pour que --dry-run fonctionne sans base ni configuration
    from app.core.database import close_database, courses_collection, users_collection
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

    try:
        user = await users_collection.find_one({"email": email.strip().lower()})
        if not user:
            print("Aucun compte avec cet e-mail : la personne doit d'abord s'inscrire.")
            return 1
        if user.get("role") not in ("instructor", "admin"):
            print("Ce compte n'est ni formateur ni administrateur.")
            print(f"  python -m scripts.set_role {email} instructor")
            return 1

        instructor_id = str(user["_id"])
        if await courses_collection.find_one({"title": COURSE["title"], "instructor_id": instructor_id}):
            print("Ce formateur a déjà un cours portant ce titre : rien n'a été créé.")
            return 1

        course = await create_course(CourseCreate(**COURSE, instructor_id=instructor_id))
        lessons_count = questions_count = 0

        for order, module in enumerate(MODULES, start=1):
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
            quiz = module["quiz"]
            quiz_id = await create_quiz(
                QuizCreate(
                    lesson_id=last_lesson_id,
                    title=quiz["title"],
                    description=quiz["description"],
                    passing_score=quiz["passing_score"],
                    time_limit=quiz["time_limit"],
                    max_attempts=quiz["max_attempts"],
                    # 8 questions tirées au hasard par tentative (toutes si la banque en a moins)
                    questions_per_attempt=quiz.get("questions_per_attempt", QUESTIONS_PER_ATTEMPT),
                )
            )
            for position, q in enumerate(quiz["questions"], start=1):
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

        print(f"Cours créé : {COURSE['title']}")
        print(f"  {len(MODULES)} chapitres, {lessons_count} leçons, {len(MODULES)} quiz, {questions_count} questions")
        print("  état : " + ("publié" if publish else "brouillon (à publier depuis l'Espace formateur)"))
        return 0
    finally:
        await close_database()


def main(argv: list[str]) -> int:
    problems = validate()
    if problems:
        print("Données du cours invalides :")
        for problem in problems:
            print(f"  - {problem}")
        return 1

    if "--dry-run" in argv:
        lessons = sum(len(m["lessons"]) for m in MODULES)
        questions = sum(len(m["quiz"]["questions"]) for m in MODULES)
        print(f"Données valides : {len(MODULES)} chapitres, {lessons} leçons, {questions} questions.")
        for number, module in enumerate(MODULES, start=1):
            print(f"  {module['title']}  ({len(module['lessons'])} leçons, quiz de {len(module['quiz']['questions'])} questions)")
        return 0

    args = [a for a in argv if not a.startswith("--")]
    if len(args) != 1:
        print("Usage : python -m scripts.seed_arithmetique <email_du_formateur> [--publish]")
        print("        python -m scripts.seed_arithmetique --dry-run")
        return 2
    return asyncio.run(seed(args[0], publish="--publish" in argv))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
