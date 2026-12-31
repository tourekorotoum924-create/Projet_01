"""
Applique aux cours déjà enregistrés en base les corrections de texte des leçons (tutoiement, formules…)
faites dans scripts/data après leur création. Les corrections sont dans scripts/data/lesson_updates.py.

    python -m scripts.update_lesson_text --dry-run     # affiche ce qui changerait, sans rien écrire
    python -m scripts.update_lesson_text               # met à jour les leçons
    docker compose exec api python -m scripts.update_lesson_text

La mise à jour se fait ligne par ligne : une ligne n'est remplacée que si elle est restée identique au texte
d'origine. Une ligne modifiée dans l'Espace formateur est donc conservée (et signalée), comme tout le reste de
la leçon (liens « Tutoriel : », ajouts de l'enseignant). Sans risque à relancer : une ligne déjà corrigée
n'est plus retrouvée, et rien n'est réécrit.
"""

import asyncio
import sys

from scripts.data.lesson_updates import LESSON_UPDATES


def apply_updates(content: str, pairs: list[tuple[str, str]]) -> tuple[str, int, list[str]]:
    """Texte corrigé, nombre de lignes remplacées, et lignes d'origine introuvables (déjà corrigées exclues)."""
    fixes = dict(pairs)
    lines = content.split("\n")
    present = set(lines)
    replaced = 0
    for i, line in enumerate(lines):
        if line in fixes:
            lines[i] = fixes[line]
            replaced += 1
    missing = [old for old, new in pairs if old not in present and new not in present]
    return "\n".join(lines), replaced, missing


async def run(dry_run: bool) -> int:
    # Imports de l'application ici, comme dans add_tutorial_links.py
    from app.core.database import (
        close_database,
        courses_collection,
        lessons_collection,
        modules_collection,
    )
    from app.services.common import now

    prefix = "[essai] " if dry_run else ""
    try:
        changed = lines_done = 0
        for course_title, lessons in LESSON_UPDATES.items():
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
                    {"module_id": {"$in": module_ids}, "title": {"$in": list(lessons)}}
                )
                async for lesson in cursor:
                    updated, replaced, missing = apply_updates(
                        lesson["content"], lessons[lesson["title"]]
                    )
                    for old in missing:
                        print(
                            f"  conservée (modifiée dans l'Espace formateur ?) : {lesson['title']} : {old[:70]}"
                        )
                    if not replaced:
                        continue
                    changed += 1
                    lines_done += replaced
                    print(f"{prefix}{course_title} / {lesson['title']} : {replaced} ligne(s)")
                    if not dry_run:
                        await lessons_collection.update_one(
                            {"_id": lesson["_id"]},
                            {"$set": {"content": updated, "updated_at": now()}},
                        )
        verb = "à mettre à jour" if dry_run else "mise(s) à jour"
        print(f"{changed} leçon(s) {verb}, {lines_done} ligne(s).")
        return 0
    finally:
        await close_database()


def main() -> None:
    sys.exit(asyncio.run(run(dry_run="--dry-run" in sys.argv[1:])))


if __name__ == "__main__":
    main()
