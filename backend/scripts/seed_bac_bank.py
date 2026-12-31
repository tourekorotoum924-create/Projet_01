"""
Crée le cours qui vend la banque de sujets de bac (« Sujets de bac : Terminale C »). S'y inscrire (achat,
abonnement ou licence d'école) donne accès aux sujets de la page /sujets-bac ; les sujets eux-mêmes sont
dans app/data/bac_subjects.json (voir app/services/bac_service.py).

    python -m scripts.seed_bac_bank prof@exemple.com 5000             # crée le cours, prix 5 000 F CFA
    python -m scripts.seed_bac_bank prof@exemple.com 5000 --publish   # et l'active tout de suite
    docker compose exec api python -m scripts.seed_bac_bank prof@exemple.com 5000 --publish

Le compte doit être formateur ou administrateur. Le prix se change ensuite dans l'Espace formateur, comme
pour tout cours. Refuse de créer une seconde banque.
"""

import asyncio
import sys

TITLE = "Sujets de bac : Terminale C"
DESCRIPTION = (
    "Une banque de sujets complets de bac, originaux, couvrant toutes les notions du programme de "
    "Terminale C : arithmétique, algèbre, analyse et géométrie. Chaque sujet comporte des exercices et un "
    "problème notés sur 20, des indices par paliers, des réponses vérifiées automatiquement et un corrigé "
    "détaillé. Entraîne-toi en conditions réelles avec le mode examen chronométré, puis "
    "note ta copie avec le barème. Chaque sujet s'imprime aussi pour travailler sur papier."
)
LESSON = """
MODE D'EMPLOI
La banque se trouve dans le menu, rubrique « Sujets de bac ». Pour chaque sujet, tu peux :
• le travailler question par question : indices par paliers, vérification de tes réponses, corrigé à afficher ;
• le passer en mode examen, chronométré (2 heures pour une épreuve courte, 4 heures pour un bac blanc), puis tu notes ta copie avec le corrigé et le barème ;
• l'imprimer, avec ou sans corrigé, pour travailler sur papier.

CONSEIL
Commence par les sujets de niveau 1, et passe au moins un sujet par semaine en mode examen pendant les
derniers mois : c'est le meilleur entraînement à la gestion du temps.
"""


async def run(email: str, price: float, publish: bool) -> int:
    from app.core.database import close_database, courses_collection, users_collection
    from app.schemas.course import CourseCreate
    from app.schemas.lesson import LessonCreate
    from app.schemas.module import ModuleCreate
    from app.services.bac_service import PRODUCT
    from app.services.common import oid
    from app.services.course_service import activate_course, create_course
    from app.services.lesson_service import create_lesson
    from app.services.module_service import create_module

    try:
        if await courses_collection.find_one({"product": PRODUCT}):
            print("La banque de sujets existe déjà : rien n'a été créé.")
            return 1
        user = await users_collection.find_one({"email": email.strip().lower()})
        if not user or user.get("role") not in ("instructor", "admin"):
            print("Compte introuvable, ou ni formateur ni administrateur.")
            return 1
        course = await create_course(
            CourseCreate(
                title=TITLE,
                description=DESCRIPTION,
                category="Mathématiques",
                price=price,
                instructor_id=str(user["_id"]),
            )
        )
        await courses_collection.update_one(
            {"_id": oid(course["id"], "course id")}, {"$set": {"product": PRODUCT}}
        )
        module = await create_module(
            ModuleCreate(
                title="Mode d'emploi",
                description="Comment travailler les sujets de bac.",
                course_id=course["id"],
                order=1,
            )
        )
        await create_lesson(
            LessonCreate(
                module_id=module["id"],
                title="Comment utiliser la banque de sujets",
                content=LESSON.strip(),
                video_url=None,
                duration=5,
            )
        )
        if publish:
            await activate_course(course["id"])
        print(f"Créé : {TITLE} ({price:g} F CFA, {'publié' if publish else 'brouillon'}).")
        return 0
    finally:
        await close_database()


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(asyncio.run(run(args[0], float(args[1]), publish="--publish" in sys.argv)))


if __name__ == "__main__":
    main()
