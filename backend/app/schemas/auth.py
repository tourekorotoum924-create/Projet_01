# app/schemas/auth.py


from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator

from app.core.phone import Telephone

# ===================================
# PASSWORD VALIDATOR
# ===================================


# Mots de passe trop courants, refusés même s'ils sont assez longs (comparés en minuscules)
COMMON_PASSWORDS = frozenset(
    {
        "1234567890",
        "12345678910",
        "0123456789",
        "1111111111",
        "0000000000",
        "9876543210",
        "azertyuiop",
        "qwertyuiop",
        "azerty1234",
        "azerty12345",
        "qwerty1234",
        "qwerty12345",
        "motdepasse",
        "motdepasse1",
        "motdepasse123",
        "password12",
        "password123",
        "password1234",
        "passw0rd123",
        "bonjour123",
        "bonjour1234",
        "soleil1234",
        "iloveyou12",
        "jetaime123",
        "abcdef1234",
        "abcdefghij",
        "azerty123456",
        "sira123456",
        "siramathlab",
        "mathlab123",
        "mathematiques",
        "mathematique",
        "bamako1234",
        "bamako2026",
        "mali123456",
        "mali2026!",
        "welcome123",
        "admin12345",
        "administrateur",
        "football123",
        "1q2w3e4r5t",
        "a1b2c3d4e5",
    }
)


def validate_password_strength(password: str) -> str:
    """
    Règle simple, facile à taper sur un téléphone : 10 caractères au moins, sans majuscule ni
    caractère spécial imposés (la longueur protège mieux que la complexité), mais pas un mot de passe
    courant ni une suite de quelques caractères répétés.
    """
    if len(password) < 10:
        raise ValueError("Le mot de passe doit faire au moins 10 caractères.")

    # bcrypt ignore ou refuse tout ce qui dépasse 72 octets
    if len(password.encode("utf-8")) > 72:
        raise ValueError("Le mot de passe est trop long (72 octets au plus).")

    if password.lower() in COMMON_PASSWORDS or len(set(password.lower())) < 4:
        raise ValueError(
            "Ce mot de passe est trop courant : choisis-en un autre, par exemple une petite phrase."
        )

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
