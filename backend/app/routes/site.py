from fastapi import APIRouter, Depends, Query, status

from app.core.permissions import get_current_user_id, require_admin
from app.core.rate_limit import rate_limit
from app.schemas.site import (
    AdIn,
    BlogPostIn,
    BlogPostUpdate,
    ContactIn,
    SiteSettingsUpdate,
    TestimonialIn,
    TestimonialUpdate,
)
from app.services import site_service as svc
from app.services.user_service import get_user

router = APIRouter(prefix="/site", tags=["Site"])

# --- Public --------------------------------------------------------------------------------


@router.get("/settings")
async def public_settings():
    return await svc.get_settings()


@router.get("/ads")
async def public_ads(placement: str | None = Query(None, pattern="^(home|courses)$")):
    return await svc.list_ads(placement)


@router.get("/blog")
async def public_blog():
    return await svc.list_posts()


@router.get("/blog/{slug}")
async def public_post(slug: str):
    return await svc.get_post_by_slug(slug)


@router.get("/testimonials")
async def public_testimonials():
    return await svc.list_testimonials()


@router.post(
    "/contact",
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(rate_limit("contact", 5, 3600))],
)
async def contact(data: ContactIn):
    await svc.save_contact_message(data.model_dump())
    return {"success": True}


@router.post("/testimonials", status_code=status.HTTP_201_CREATED)
async def submit_testimonial(data: TestimonialIn, user_id: str = Depends(get_current_user_id)):
    """Un élève propose son témoignage : il n'est visible qu'après validation par l'administration."""
    await svc.create_testimonial(data.model_dump(), approved=False, user_id=user_id)
    return {"success": True, "message": "Merci ! Votre témoignage sera publié après relecture."}


# --- Administration ------------------------------------------------------------------------

admin = APIRouter(prefix="/admin", dependencies=[Depends(require_admin)])


@admin.put("/settings")
async def update_settings(data: SiteSettingsUpdate):
    return await svc.update_settings(data.model_dump(exclude_unset=True))


@admin.get("/ads")
async def admin_ads():
    return await svc.list_ads(None, only_active=False)


@admin.post("/ads", status_code=201)
async def admin_create_ad(data: AdIn):
    return await svc.create_ad(data.model_dump())


@admin.put("/ads/{ad_id}")
async def admin_update_ad(ad_id: str, data: AdIn):
    return await svc.update_ad(ad_id, data.model_dump())


@admin.delete("/ads/{ad_id}")
async def admin_delete_ad(ad_id: str):
    await svc.delete_ad(ad_id)
    return {"success": True}


@admin.get("/blog")
async def admin_blog():
    return await svc.list_posts(only_published=False)


@admin.get("/blog/{post_id}")
async def admin_post(post_id: str):
    return await svc.get_post_by_id(post_id)


@admin.post("/blog", status_code=201)
async def admin_create_post(data: BlogPostIn, payload: dict = Depends(require_admin)):
    author = (await get_user(str(payload["sub"]))).get("username", "")
    return await svc.create_post(data.model_dump(), author)


@admin.put("/blog/{post_id}")
async def admin_update_post(post_id: str, data: BlogPostUpdate):
    return await svc.update_post(post_id, data.model_dump(exclude_unset=True, exclude_none=True))


@admin.delete("/blog/{post_id}")
async def admin_delete_post(post_id: str):
    await svc.delete_post(post_id)
    return {"success": True}


@admin.get("/testimonials")
async def admin_testimonials():
    return await svc.list_testimonials(only_approved=False)


@admin.post("/testimonials", status_code=201)
async def admin_create_testimonial(data: TestimonialIn):
    return await svc.create_testimonial(data.model_dump(), approved=True)


@admin.put("/testimonials/{testimonial_id}")
async def admin_update_testimonial(testimonial_id: str, data: TestimonialUpdate):
    return await svc.update_testimonial(testimonial_id, data.model_dump(exclude_unset=True, exclude_none=True))


@admin.delete("/testimonials/{testimonial_id}")
async def admin_delete_testimonial(testimonial_id: str):
    await svc.delete_testimonial(testimonial_id)
    return {"success": True}


@admin.get("/messages")
async def admin_messages():
    return await svc.list_messages()


@admin.patch("/messages/{message_id}/read")
async def admin_message_read(message_id: str, read: bool = True):
    return await svc.set_message_read(message_id, read)


@admin.delete("/messages/{message_id}")
async def admin_delete_message(message_id: str):
    await svc.delete_message(message_id)
    return {"success": True}


router.include_router(admin)
