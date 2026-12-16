from fastapi import HTTPException

from app.core.database import lessons_collection, modules_collection
from app.schemas.lesson import LessonCreate, LessonUpdate
from app.services.common import not_found, now, oid, serialize, to_list
from app.services.content_cleanup import delete_lessons_tree


async def create_lesson(data: LessonCreate) -> dict:
    if not await modules_collection.find_one({"_id": oid(data.module_id, "module id")}):
        raise not_found("Module")

    doc = {
        "module_id": data.module_id,
        "title": data.title.strip(),
        "content": data.content,
        "video_url": data.video_url,
        "duration": max(data.duration, 0),
        "created_at": now(),
    }
    result = await lessons_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)


async def get_lesson(lesson_id: str) -> dict:
    lesson = await lessons_collection.find_one({"_id": oid(lesson_id, "lesson id")})
    if not lesson:
        raise not_found("Lesson")
    return serialize(lesson)


async def list_lessons_by_module(module_id: str) -> list[dict]:
    cursor = lessons_collection.find({"module_id": module_id}).sort("created_at", 1)
    return [serialize(lesson) for lesson in await to_list(cursor)]


async def update_lesson(lesson_id: str, data: LessonUpdate) -> dict:
    lesson_oid = oid(lesson_id, "lesson id")
    if not await lessons_collection.find_one({"_id": lesson_oid}):
        raise not_found("Lesson")

    fields = data.model_dump(exclude_unset=True)
    changes: dict = {}
    if "title" in fields:
        title = (fields["title"] or "").strip()
        if not title:
            raise HTTPException(status_code=422, detail="Le titre ne peut pas être vide")
        changes["title"] = title
    if "content" in fields:
        if not fields["content"]:
            raise HTTPException(status_code=422, detail="Le contenu ne peut pas être vide")
        changes["content"] = fields["content"]
    if "video_url" in fields:
        changes["video_url"] = fields["video_url"] or None
    if "duration" in fields:
        changes["duration"] = max(fields["duration"] or 0, 0)

    if changes:
        changes["updated_at"] = now()
        await lessons_collection.update_one({"_id": lesson_oid}, {"$set": changes})
    return await get_lesson(lesson_id)


async def delete_lesson(lesson_id: str) -> dict:
    if not await lessons_collection.find_one({"_id": oid(lesson_id, "lesson id")}):
        raise not_found("Lesson")
    await delete_lessons_tree([lesson_id])
    return {"success": True, "message": "Lesson deleted"}
