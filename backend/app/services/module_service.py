from fastapi import HTTPException

from app.core.database import (
    courses_collection,
    lessons_collection,
    modules_collection,
    quizzes_collection,
)
from app.schemas.module import ModuleCreate, ModuleUpdate
from app.services.common import not_found, now, oid, serialize, to_list
from app.services.content_cleanup import delete_modules_tree


async def create_module(data: ModuleCreate) -> dict:
    if not await courses_collection.find_one({"_id": oid(data.course_id, "course id")}):
        raise not_found("Course")

    doc = {
        "title": data.title.strip(),
        "description": data.description.strip(),
        "course_id": data.course_id,
        "order": data.order,
        "active": True,
        "created_at": now(),
        "updated_at": None,
    }
    result = await modules_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)


async def get_module(module_id: str) -> dict:
    module = await modules_collection.find_one({"_id": oid(module_id, "module id")})
    if not module:
        raise not_found("Module")
    return serialize(module)


async def list_modules_by_course(course_id: str) -> list[dict]:
    cursor = modules_collection.find({"course_id": course_id}).sort("order", 1)
    return [serialize(m) for m in await to_list(cursor)]


async def course_outline(course_id: str) -> list[dict]:
    """
    Plan du cours en un appel : chapitres dans l'ordre, leçons dans l'ordre, et le quiz de chaque leçon.
    Sert au plan du cours (quiz visibles) et aux boutons « Leçon suivante » / « Passer le quiz ».
    Titres seulement : le contenu reste derrière la route de lecture des leçons.
    """
    modules = await to_list(modules_collection.find({"course_id": course_id}).sort("order", 1))
    module_ids = [str(m["_id"]) for m in modules]
    lessons = await to_list(
        lessons_collection.find(
            {"module_id": {"$in": module_ids}},
            {"title": 1, "module_id": 1, "duration": 1, "created_at": 1},
        ).sort("created_at", 1)
    )
    quizzes = await to_list(
        quizzes_collection.find(
            {"lesson_id": {"$in": [str(lesson["_id"]) for lesson in lessons]}},
            {"title": 1, "lesson_id": 1, "created_at": 1},
        ).sort("created_at", 1)
    )
    quiz_of: dict[str, dict] = {}
    for quiz in quizzes:
        quiz_of.setdefault(quiz["lesson_id"], {"id": str(quiz["_id"]), "title": quiz["title"]})
    by_module: dict[str, list[dict]] = {mid: [] for mid in module_ids}
    for lesson in lessons:
        by_module[lesson["module_id"]].append(
            {
                "id": str(lesson["_id"]),
                "title": lesson["title"],
                "duration": lesson.get("duration", 0),
                "quiz": quiz_of.get(str(lesson["_id"])),
            }
        )
    return [
        {"id": str(m["_id"]), "title": m["title"], "lessons": by_module[str(m["_id"])]}
        for m in modules
    ]


async def update_module(module_id: str, data: ModuleUpdate) -> dict:
    module_oid = oid(module_id, "module id")
    module = await modules_collection.find_one({"_id": module_oid})
    if not module:
        raise not_found("Module")

    fields = data.model_dump(exclude_unset=True)
    # Un module ne change pas de cours : les droits ont été vérifiés sur le cours d'origine.
    if "course_id" in fields and fields["course_id"] != module["course_id"]:
        raise HTTPException(status_code=422, detail="Un module ne peut pas changer de cours")
    fields.pop("course_id", None)

    changes: dict = {}
    if "title" in fields:
        title = (fields["title"] or "").strip()
        if not title:
            raise HTTPException(status_code=422, detail="Le titre ne peut pas être vide")
        changes["title"] = title
    if "description" in fields:
        changes["description"] = (fields["description"] or "").strip()
    if "order" in fields and fields["order"] is not None:
        changes["order"] = fields["order"]
    if "active" in fields and fields["active"] is not None:
        changes["active"] = fields["active"]

    if changes:
        changes["updated_at"] = now()
        await modules_collection.update_one({"_id": module_oid}, {"$set": changes})
    return await get_module(module_id)


async def delete_module(module_id: str) -> dict:
    module = await modules_collection.find_one({"_id": oid(module_id, "module id")})
    if not module:
        raise not_found("Module")
    await delete_modules_tree([module_id])
    return {"success": True, "message": "Module deleted"}
