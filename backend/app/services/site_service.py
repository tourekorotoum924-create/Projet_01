"""Site vitrine : réglages (logo, présentation, contact), pubs, blog, témoignages, messages."""

from fastapi import HTTPException
from pymongo.errors import DuplicateKeyError

from app.core.config import settings
from app.core.database import (
    ads_collection,
    blog_posts_collection,
    contact_messages_collection,
    site_settings_collection,
    testimonials_collection,
)
from app.services.common import not_found, now, oid, serialize, to_list
from app.services.email_service import fire_and_forget, send_email
from app.services.site_rules import slugify

DEFAULT_SETTINGS = {
    "company_name": "Sira Mathlab",
    "tagline": "Les mathématiques, pas à pas",
    "presentation": "",
    "logo": None,
    "contact_email": None,
    "contact_phone": None,
    "address": None,
    "facebook_url": None,
    "whatsapp_url": None,
}


# --- Réglages ------------------------------------------------------------------------------


async def get_settings() -> dict:
    doc = await site_settings_collection.find_one({"_id": "main"}) or {}
    return {**DEFAULT_SETTINGS, **{k: v for k, v in doc.items() if k in DEFAULT_SETTINGS}}


async def update_settings(changes: dict) -> dict:
    changes = {k: v for k, v in changes.items() if k in DEFAULT_SETTINGS}
    if "logo" in changes and not changes["logo"]:
        changes["logo"] = None  # chaîne vide : retirer le logo
    if changes:
        await site_settings_collection.update_one(
            {"_id": "main"}, {"$set": {**changes, "updated_at": now()}}, upsert=True
        )
    return await get_settings()


# --- CRUD générique (pubs, témoignages) ----------------------------------------------------


async def _list(collection, query: dict, sort: list) -> list[dict]:
    return [serialize(d) for d in await to_list(collection.find(query).sort(sort))]


async def _create(collection, doc: dict) -> dict:
    doc = {**doc, "created_at": now()}
    result = await collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)


async def _update(collection, doc_id: str, changes: dict, label: str) -> dict:
    _id = oid(doc_id, f"{label} id")
    if changes:
        result = await collection.update_one({"_id": _id}, {"$set": {**changes, "updated_at": now()}})
        if not result.matched_count:
            raise not_found(label)
    doc = await collection.find_one({"_id": _id})
    if not doc:
        raise not_found(label)
    return serialize(doc)


async def _delete(collection, doc_id: str, label: str) -> None:
    if not (await collection.delete_one({"_id": oid(doc_id, f"{label} id")})).deleted_count:
        raise not_found(label)


# Publicités
async def list_ads(placement: str | None, only_active: bool = True) -> list[dict]:
    query: dict = {}
    if placement:
        query["placement"] = placement
    if only_active:
        query["active"] = True
    return await _list(ads_collection, query, [("order", 1), ("created_at", -1)])


async def create_ad(data: dict) -> dict:
    return await _create(ads_collection, data)


async def update_ad(ad_id: str, changes: dict) -> dict:
    return await _update(ads_collection, ad_id, changes, "Ad")


async def delete_ad(ad_id: str) -> None:
    await _delete(ads_collection, ad_id, "Ad")


# Témoignages
async def list_testimonials(only_approved: bool = True) -> list[dict]:
    query = {"approved": True} if only_approved else {}
    return await _list(testimonials_collection, query, [("created_at", -1)])


async def create_testimonial(data: dict, *, approved: bool, user_id: str | None = None) -> dict:
    doc = {**data, "approved": approved, "user_id": user_id}
    if user_id is None:
        doc.pop("user_id")
    try:
        return await _create(testimonials_collection, doc)
    except DuplicateKeyError as exc:
        # Un seul témoignage par élève : il peut le modifier en attendant la modération
        raise HTTPException(status_code=409, detail="Vous avez déjà envoyé un témoignage") from exc


async def update_testimonial(testimonial_id: str, changes: dict) -> dict:
    return await _update(testimonials_collection, testimonial_id, changes, "Testimonial")


async def delete_testimonial(testimonial_id: str) -> None:
    await _delete(testimonials_collection, testimonial_id, "Testimonial")


# --- Blog ----------------------------------------------------------------------------------


async def _unique_slug(title: str, exclude_id=None) -> str:
    base = slugify(title) or "article"
    slug, n = base, 1
    while True:
        existing = await blog_posts_collection.find_one({"slug": slug})
        if not existing or (exclude_id is not None and existing["_id"] == exclude_id):
            return slug
        n += 1
        slug = f"{base}-{n}"


async def create_post(data: dict, author: str) -> dict:
    current = now()
    doc = {
        **data,
        "title": data["title"].strip(),
        "slug": await _unique_slug(data["title"]),
        "author": author,
        "published_at": current if data.get("published") else None,
        "updated_at": None,
        "created_at": current,
    }
    result = await blog_posts_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)


async def update_post(post_id: str, changes: dict) -> dict:
    _id = oid(post_id, "post id")
    post = await blog_posts_collection.find_one({"_id": _id})
    if not post:
        raise not_found("Post")
    if "title" in changes:
        changes["title"] = changes["title"].strip()
    # La date de publication est fixée à la première publication et ne bouge plus
    if changes.get("published") and not post.get("published_at"):
        changes["published_at"] = now()
    changes["updated_at"] = now()
    await blog_posts_collection.update_one({"_id": _id}, {"$set": changes})
    return serialize(await blog_posts_collection.find_one({"_id": _id}))


async def delete_post(post_id: str) -> None:
    await _delete(blog_posts_collection, post_id, "Post")


async def list_posts(only_published: bool = True) -> list[dict]:
    query = {"published": True} if only_published else {}
    posts = await to_list(
        blog_posts_collection.find(query, {"content": 0}).sort([("published_at", -1), ("created_at", -1)])
    )
    return [serialize(p) for p in posts]


async def get_post_by_slug(slug: str) -> dict:
    post = await blog_posts_collection.find_one({"slug": slug, "published": True})
    if not post:
        raise not_found("Post")
    return serialize(post)


async def get_post_by_id(post_id: str) -> dict:
    post = await blog_posts_collection.find_one({"_id": oid(post_id, "post id")})
    if not post:
        raise not_found("Post")
    return serialize(post)


# --- Contact -------------------------------------------------------------------------------


async def save_contact_message(data: dict) -> bool:
    """Les robots (champ piège rempli) reçoivent un succès factice : rien n'est enregistré."""
    if data.get("website"):
        return False
    doc = {k: data[k] for k in ("name", "email", "subject", "message")}
    doc.update({"read": False, "created_at": now()})
    await contact_messages_collection.insert_one(doc)

    target = settings.CONTACT_NOTIFY_EMAIL or (await get_settings()).get("contact_email")
    if target:
        fire_and_forget(
            send_email(
                target,
                f"[Contact] {doc['subject'] or 'Nouveau message'}",
                f"De : {doc['name']} <{doc['email']}>\n\n{doc['message']}",
            )
        )
    return True


async def list_messages() -> list[dict]:
    return await _list(contact_messages_collection, {}, [("created_at", -1)])


async def set_message_read(message_id: str, read: bool) -> dict:
    return await _update(contact_messages_collection, message_id, {"read": read}, "Message")


async def delete_message(message_id: str) -> None:
    await _delete(contact_messages_collection, message_id, "Message")
