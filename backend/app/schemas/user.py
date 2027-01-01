from datetime import datetime
from enum import Enum

from pydantic import EmailStr, Field

from app.schemas.base import BaseSchema


class UserRole(str, Enum):
    ADMIN = "admin"
    INSTRUCTOR = "instructor"
    STUDENT = "student"


class UserCreate(BaseSchema):
    username: str
    email: EmailStr
    password: str
    role: UserRole = UserRole.STUDENT


# Réservé à l'administration (plus utilisé par PUT /users/{id})
class UserUpdate(BaseSchema):
    username: str | None = None
    email: EmailStr | None = None
    password: str | None = None

    role: UserRole | None = None

    active: bool | None = None

    is_verified: bool | None = None


# Profil modifiable par l'utilisateur lui-même : ni rôle, ni état, ni mot de passe
# (le mot de passe se change via /auth/change-password)
class UserProfileUpdate(BaseSchema):
    username: str | None = Field(default=None, min_length=3, max_length=50)
    email: EmailStr | None = None
    # Obligatoire pour changer sa propre adresse : une session volée ne suffit pas à détourner le compte
    # (nouvelle adresse puis « mot de passe oublié »)
    current_password: str | None = Field(default=None, max_length=128)


class UserResponse(BaseSchema):
    id: str

    username: str

    email: EmailStr | None = None

    phone: str | None = None

    role: str

    roles: list[str]

    active: bool

    is_verified: bool

    two_factor_enabled: bool = False

    # Nom imprimé sur les attestations
    full_name: str | None = None

    created_at: datetime | None = None

    updated_at: datetime | None = None


class DeleteResponse(BaseSchema):
    success: bool = True
    message: str
