# app/schemas/auth.py

import re

from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator

from app.core.phone import Telephone

# ===================================
# PASSWORD VALIDATOR
# ===================================


def validate_password_strength(password: str) -> str:
    if len(password) < 8:
        raise ValueError("Password must contain at least 8 characters")

    # bcrypt ignore ou refuse tout ce qui dépasse 72 octets
    if len(password.encode("utf-8")) > 72:
        raise ValueError("Password must not exceed 72 bytes")

    if not re.search(r"[A-Z]", password):
        raise ValueError("Password must contain at least one uppercase letter")

    if not re.search(r"[a-z]", password):
        raise ValueError("Password must contain at least one lowercase letter")

    if not re.search(r"\d", password):
        raise ValueError("Password must contain at least one digit")

    if not re.search(r"[!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>/?]", password):
        raise ValueError("Password must contain at least one special character")

    return password


# ===================================
# REGISTER
# ===================================


class RegisterSchema(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    # Au moins l'un des deux : beaucoup d'élèves ont un téléphone mais pas d'adresse e-mail
    email: EmailStr | None = None
    phone: Telephone | None = None
    password: str
    # `role` supprimé : le client ne choisit jamais son rôle

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str):
        return validate_password_strength(value)

    @model_validator(mode="after")
    def email_ou_telephone(self):
        if not self.email and not self.phone:
            raise ValueError("Indique une adresse e-mail ou un numéro de téléphone")
        return self


# ===================================
# LOGIN
# ===================================


class LoginSchema(BaseModel):
    # Connexion par e-mail, par numéro de téléphone (vérifié), ou par identifiant (élèves importés par une école)
    email: EmailStr | None = None
    phone: Telephone | None = None
    username: str | None = Field(default=None, min_length=3, max_length=50)
    password: str = Field(..., max_length=128)

    @model_validator(mode="after")
    def email_ou_telephone(self):
        if not self.email and not self.phone and not self.username:
            raise ValueError("Indique une adresse e-mail, un numéro de téléphone ou un identifiant")
        return self


# ===================================
# REFRESH TOKEN
# ===================================


class RefreshTokenSchema(BaseModel):
    refresh_token: str


# ===================================
# CHANGE PASSWORD
# ===================================


class ChangePasswordSchema(BaseModel):
    old_password: str = Field(..., max_length=128)
    new_password: str

    @field_validator("new_password")
    @classmethod
    def validate_password(cls, value: str):
        return validate_password_strength(value)


# ===================================
# FORGOT / RESET PASSWORD (routes à écrire)
# ===================================


class ForgotPasswordSchema(BaseModel):
    email: EmailStr


class ResetPasswordSchema(BaseModel):
    token: str = Field(..., min_length=20, max_length=200)
    password: str

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str):
        return validate_password_strength(value)


class VerifyEmailSchema(BaseModel):
    token: str = Field(..., min_length=20, max_length=200)


# ===================================
# TÉLÉPHONE ET CODES SMS
# ===================================

_CODE_SMS = Field(..., pattern=r"^\s*\d{6}\s*$")


class PhoneSchema(BaseModel):
    phone: Telephone


class PhoneCodeSchema(BaseModel):
    phone: Telephone
    code: str = _CODE_SMS


class PhoneResetSchema(BaseModel):
    phone: Telephone
    code: str = _CODE_SMS
    password: str

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str):
        return validate_password_strength(value)


class PhoneAddSchema(BaseModel):
    phone: Telephone
    # Une session volée ne suffit pas pour mettre son propre numéro sur le compte
    password: str = Field(..., max_length=128)


class SmsCodeSchema(BaseModel):
    code: str = _CODE_SMS


class PasswordConfirmSchema(BaseModel):
    password: str = Field(..., max_length=128)


class PhoneStartResponseSchema(BaseModel):
    success: bool
    message: str
    phone: str | None = None  # numéro normalisé (+223…) à réutiliser pour l'étape du code


class MessageResponseSchema(BaseModel):
    success: bool
    message: str


# ===================================
# TOKEN (usage interne : les tokens ne sortent plus dans le JSON)
# ===================================


class TokenSchema(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "Bearer"


# ===================================
# USER SESSION
# ===================================


class SessionUserSchema(BaseModel):
    id: str
    username: str
    email: EmailStr | None = None
    phone: str | None = None  # numéro vérifié
    phone_pending: str | None = None  # numéro ajouté, en attente du code
    role: str
    roles: list[str] = []
    active: bool = True
    is_verified: bool = False
    two_factor_enabled: bool = False
    admin_2fa_pending: bool = False
    must_change_password: bool = False  # mot de passe provisoire : à changer avant tout
    organization_id: str | None = None  # école sous licence
    org_role: str | None = None  # director | teacher | student


# ===================================
# RESPONSES
# ===================================


class AuthResponseSchema(BaseModel):
    success: bool
    message: str
    user_id: str | None = None
    # Inscription avec un numéro : le compte s'ouvre après le code reçu par SMS
    phone_verification_required: bool = False
    phone: str | None = None


class LoginResponseSchema(BaseModel):
    success: bool
    message: str
    # None tant que le code de double authentification n'a pas été donné
    user: SessionUserSchema | None = None
    two_factor_required: bool = False
    # Jeton de la connexion en attente, à renvoyer avec le code (POST /auth/2fa/login)
    challenge: str | None = None
    # `tokens` retiré : ils voyagent uniquement dans les cookies httpOnly


# ===================================
# DOUBLE AUTHENTIFICATION (2FA)
# ===================================

_CODE = Field(..., min_length=6, max_length=20)


class TwoFactorLoginSchema(BaseModel):
    challenge: str = Field(..., min_length=20, max_length=100)
    code: str = _CODE


class TwoFactorSetupSchema(BaseModel):
    password: str = Field(..., max_length=128)


class TwoFactorCodeSchema(BaseModel):
    code: str = _CODE


class TwoFactorDisableSchema(BaseModel):
    password: str = Field(..., max_length=128)
    code: str = _CODE


class TwoFactorStatusSchema(BaseModel):
    enabled: bool
    recovery_codes_left: int
    required: bool


class TwoFactorSetupResponseSchema(BaseModel):
    secret: str
    otpauth_uri: str


class RecoveryCodesSchema(BaseModel):
    success: bool = True
    # Montrés UNE seule fois : seule leur empreinte est gardée
    recovery_codes: list[str]


class RefreshResponseSchema(BaseModel):
    success: bool
    message: str
    # access_token / refresh_token retirés pour la même raison


class LogoutResponseSchema(BaseModel):
    success: bool
    message: str


class ChangePasswordResponseSchema(BaseModel):
    success: bool
    message: str


class MeResponseSchema(BaseModel):
    success: bool
    user: SessionUserSchema


# /auth/session : 200 avec user=null pour un visiteur anonyme
class SessionResponseSchema(BaseModel):
    success: bool
    user: SessionUserSchema | None = None


class ErrorResponseSchema(BaseModel):
    detail: str
