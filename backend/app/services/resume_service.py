"""
Reprise des cours suivis : la prochaine leçon à valider (la première du plan qui ne l'est pas), et où en
est l'élève, chapitre par chapitre. Sert au bouton « Reprendre » de la page du cours et de « Mon apprentissage ».
"""

from app.core.database import enrollments_collection, lesson_progress_collection
from app.services.common import to_list
from app.services.module_service import course_outline


async def resume_for_user(user_id: str) -> list[dict]:
    out: list[dict] = []
    for enrollment in await to_list(enrollments_collection.find({"user_id": user_id})):
        course_id = enrollment["course_id"]
        enrollment_id = str(enrollment["_id"])
        outline = await course_outline(course_id)
        done = {
            d["lesson_id"]
            for d in await to_list(
                lesson_progress_collection.find({"enrollment_id": enrollment_id}, {"lesson_id": 1})
            )
        }
        lessons = [(m, lesson) for m in outline for lesson in m["lessons"]]
        nxt = next(((m, lesson) for m, lesson in lessons if lesson["id"] not in done), None)
        chapters = [m for m in outline if m["lessons"]]
        out.append(
            {
                "course_id": course_id,
                "enrollment_id": enrollment_id,
                "next_lesson": (
                    {"id": nxt[1]["id"], "title": nxt[1]["title"], "chapter": nxt[0]["title"]}
                    if nxt
                    else None
                ),
                "lessons_done": sum(1 for _, lesson in lessons if lesson["id"] in done),
                "lessons_total": len(lessons),
                "chapters_done": sum(
                    1 for m in chapters if all(lesson["id"] in done for lesson in m["lessons"])
                ),
                "chapters_total": len(chapters),
                "completed_lesson_ids": [lesson["id"] for _, lesson in lessons if lesson["id"] in done],
            }
        )
    return out
