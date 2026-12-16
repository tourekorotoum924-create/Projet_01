from fastapi import HTTPException

from app.core.database import courses_collection, modules_collection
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
