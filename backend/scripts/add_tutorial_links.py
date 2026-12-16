"""
Ajoute les liens « Revoir la méthode pas à pas » (lignes « Tutoriel : … ») aux exercices et défis
des cours déjà enregistrés en base : Algèbre, Analyse, Arithmétique et Géométrie (Terminale C).

    python -m scripts.add_tutorial_links --dry-run     # affiche ce qui changerait, sans rien écrire
    python -m scripts.add_tutorial_links               # met à jour les leçons
    docker compose exec api python -m scripts.add_tutorial_links

Sans risque à relancer : un exercice qui a déjà sa ligne « Tutoriel : » n'est pas modifié, et seules les
leçons d'exercices des quatre cours sont touchées (repérées par leur titre). Les modifications faites dans
l'Espace formateur sont conservées. Tables : tutorials.py de chaque cours dans scripts/data/, réunies dans
la variable TUTORIALS de chaque course.py.
"""

import asyncio
import sys

from scripts.data.algebre_terminale_c import course as algebre
from scripts.data.analyse_terminale_c import course as analyse
from scripts.data.arithmetique_terminale_c import course as arithmetique
from scripts.data.geometrie_terminale_c import course as geometrie
from scripts.data.tutorial_links import add_tutorial_lines

# (titre du cours, table des liens)
COURSES = [(c.COURSE["title"], c.TUTORIALS) for c in (algebre, analyse, arithmetique, geometrie)]


async def run(dry_run: bool) -> int:
    # Imports de l'application ici, comme dans seed_arithmetique.py
    from app.core.database import (
        close_database,
        courses_collection,
        lessons_collection,
        modules_collection,
    )
    from app.services.common import now

    try:
        changed = 0
        for course_title, links in COURSES:
            courses = [
                x async for x in courses_collection.find({"title": course_title}, {"_id": 1})
            ]
            if not courses:
                print(f"Aucun cours « {course_title} » en base : ignoré.")
                continue
            for course in courses:
                module_ids = [
                    str(m["_id"])
                    async for m in modules_collection.find(
                        {"course_id": str(course["_id"])}, {"_id": 1}
                    )
                ]
                cursor = lessons_collection.find(
                    {"module_id": {"$in": module_ids}, "title": {"$in": list(links)}}
                )
                async for lesson in cursor:
                    updated = add_tutorial_lines(lesson["content"], links[lesson["title"]])
                    if updated == lesson["content"]:
                        continue
                    changed += 1
                    added = updated.count("Tutoriel :") - lesson["content"].count("Tutoriel :")
                    print(
                        f"{'[essai] ' if dry_run else ''}{course_title} / {lesson['title']} : {added} lien(s) ajouté(s)"
                    )
                    if not dry_run:
                        await lessons_collection.update_one(
                            {"_id": lesson["_id"]},
                            {"$set": {"content": updated, "updated_at": now()}},
                        )

        print(f"{changed} leçon(s) {'à mettre à jour' if dry_run else 'mise(s) à jour'}.")
        return 0
    finally:
        await close_database()


def main() -> None:
    sys.exit(asyncio.run(run(dry_run="--dry-run" in sys.argv[1:])))


if __name__ == "__main__":
    main()
