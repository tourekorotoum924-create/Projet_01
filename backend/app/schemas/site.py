from typing import Literal

from pydantic import EmailStr, Field, field_validator

from app.schemas.base import BaseSchema
from app.services.site_rules import check_http_url, check_logo_data_uri


def _opt_url(value: str | None) -> str | None:
    return check_http_url(value) if value else None


class SiteSettingsUpdate(BaseSchema):
    company_name: str | None = Field(default=None, min_length=1, max_length=100)
    tagline: str | None = Field(default=None, max_length=200)
    presentation: str | None = Field(default=None, max_length=8000)
    # data URI envoyée par le navigateur ; chaîne vide = retirer le logo
    logo: str | None = None
    contact_email: EmailStr | None = None
    contact_phone: str | None = Field(default=None, max_length=40)
    address: str | None = Field(default=None, max_length=300)
    facebook_url: str | None = None
    whatsapp_url: str | None = None

    @field_validator("logo")
    @classmethod
    def _logo(cls, v: str | None) -> str | None:
        return check_logo_data_uri(v) if v else v

    @field_validator("facebook_url", "whatsapp_url")
    @classmethod
    def _urls(cls, v: str | None) -> str | None:
        return _opt_url(v)


class AdIn(BaseSchema):
    title: str = Field(min_length=1, max_length=120)
    text: str = Field(default="", max_length=300)
    image_url: str | None = None
    link_url: str
    placement: str = Field(default="home", pattern="^(home|courses)$")
    active: bool = True
    order: int = 0

    @field_validator("link_url")
    @classmethod
    def _link(cls, v: str) -> str:
        return check_http_url(v)

    @field_validator("image_url")
    @classmethod
    def _img(cls, v: str | None) -> str | None:
        return _opt_url(v)


class BlogPostIn(BaseSchema):
    title: str = Field(min_length=1, max_length=200)
    excerpt: str = Field(default="", max_length=400)
    content: str = Field(min_length=1, max_length=50000)
    cover_url: str | None = None
    published: bool = False

    @field_validator("cover_url")
    @classmethod
    def _cover(cls, v: str | None) -> str | None:
        return _opt_url(v)


class BlogPostUpdate(BaseSchema):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    excerpt: str | None = Field(default=None, max_length=400)
    content: str | None = Field(default=None, min_length=1, max_length=50000)
    cover_url: str | None = None
    published: bool | None = None

    @field_validator("cover_url")
    @classmethod
    def _cover(cls, v: str | None) -> str | None:
        return _opt_url(v)


class TestimonialIn(BaseSchema):
    author_name: str = Field(min_length=1, max_length=80)
    role: str = Field(default="", max_length=120)
    text: str = Field(min_length=10, max_length=1000)
    rating: int | None = Field(default=None, ge=1, le=5)


class TestimonialUpdate(BaseSchema):
    author_name: str | None = Field(default=None, min_length=1, max_length=80)
    role: str | None = Field(default=None, max_length=120)
    text: str | None = Field(default=None, min_length=10, max_length=1000)
    rating: int | None = Field(default=None, ge=1, le=5)
    approved: bool | None = None


class ContactIn(BaseSchema):
    name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    subject: str = Field(default="", max_length=150)
    message: str = Field(min_length=10, max_length=3000)
    website: str = ""  # piège à robots : un humain ne remplit jamais ce champ caché


class LicenceRequestIn(BaseSchema):
    """Demande de licence déposée par un établissement depuis la page Tarifs."""

    school: str = Field(min_length=2, max_length=120)
    city: str = Field(default="", max_length=80)
    contact_name: str = Field(min_length=1, max_length=80)
    phone: str = Field(min_length=6, max_length=20, pattern=r"^[+0-9 ().-]+$")
    email: EmailStr | None = None
    students: int = Field(ge=1, le=5000)
    message: str = Field(default="", max_length=1000)
    website: str = ""  # piège à robots, comme le formulaire de contact


class LicenceRequestStatus(BaseSchema):
    status: Literal["new", "contacted", "won", "lost"]
