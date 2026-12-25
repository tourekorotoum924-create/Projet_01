from datetime import UTC, date, datetime, time

from pydantic import Field, field_validator

from app.schemas.base import BaseSchema


def _end_of_day(value: date | datetime | None) -> datetime | None:
    """« 2027-07-31 » -> 31/07/2027 23:59:59 UTC : la licence court jusqu'au soir du dernier jour."""
    if value is None:
        return None
    if isinstance(value, datetime):
        return value if value.tzinfo else value.replace(tzinfo=UTC)
    return datetime.combine(value, time(23, 59, 59), tzinfo=UTC)


class OrganizationCreate(BaseSchema):
    name: str = Field(min_length=2, max_length=120)
    city: str = Field(default="", max_length=80)
    seats: int = Field(ge=1, le=20000)  # places élèves de la licence
    licence_until: date | datetime | None = None
    course_ids: list[str] = Field(default_factory=list, max_length=50)

    _end = field_validator("licence_until")(lambda cls, v: _end_of_day(v))


class OrganizationUpdate(BaseSchema):
    name: str | None = Field(default=None, min_length=2, max_length=120)
    city: str | None = Field(default=None, max_length=80)
    seats: int | None = Field(default=None, ge=1, le=20000)
    licence_until: date | datetime | None = None
    course_ids: list[str] | None = Field(default=None, max_length=50)

    _end = field_validator("licence_until")(lambda cls, v: _end_of_day(v))


class MemberIdentifier(BaseSchema):
    identifier: str = Field(
        min_length=5, max_length=120
    )  # e-mail ou téléphone d'un compte existant


class CsvImport(BaseSchema):
    csv: str = Field(min_length=1, max_length=300_000)
