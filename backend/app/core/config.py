from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

# backend/  (config.py est dans backend/app/core/)
BASE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    ENVIRONMENT: Literal["development", "production", "test"] = "development"
    API_PREFIX: str = "/api"
    LOG_LEVEL: str = "INFO"

    # Hôtes acceptés (en-tête Host). En production : le domaine + localhost (healthcheck)
    ALLOWED_HOSTS: list[str] = ["*"]
    # CORS : inutile quand le frontend et l'API sont servis sous le même domaine
    CORS_ORIGINS: list[str] = []

    # MongoDB
    MONGO_URI: str
    DATABASE_NAME: str
    MONGO_MAX_POOL_SIZE: int = 50
    MONGO_TIMEOUT_MS: int = 5000

    # JWT : secret long et aléatoire
    # python -c "import secrets; print(secrets.token_urlsafe(48))"
    JWT_SECRET_KEY: str = Field(..., min_length=32)
    JWT_ALGORITHM: Literal["HS256", "HS384", "HS512"] = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Redis
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379
    REDIS_DB: int = 0
    REDIS_PASSWORD: str | None = None

    # Cookies de session
    COOKIE_SECURE: bool | None = None  # None : activé automatiquement en production
    COOKIE_SAMESITE: Literal["lax", "strict", "none"] = "lax"
    COOKIE_DOMAIN: str | None = None

    # URL publique du site (liens dans les e-mails) : https en production
    PUBLIC_URL: str = "http://localhost:5173"

    # E-mail. Fournisseur : "auto" = API Brevo si BREVO_API_KEY, sinon SMTP si SMTP_HOST, sinon
    # rien ne part (en développement, l'e-mail est affiché dans les logs).
    EMAIL_PROVIDER: Literal["auto", "brevo", "smtp", "log"] = "auto"
    # Clé API Brevo (Paramètres > SMTP & API > onglet « Clés API ») : ce n'est PAS la clé SMTP.
    BREVO_API_KEY: str | None = None
    BREVO_API_URL: str = "https://api.brevo.com/v3/smtp/email"
    # SMTP : utilisé si EMAIL_PROVIDER=smtp, ou en secours quand l'API Brevo échoue.
    SMTP_HOST: str | None = None
    SMTP_PORT: int = 587  # 465 = SSL, sinon STARTTLS
    SMTP_USER: str | None = None
    SMTP_PASSWORD: str | None = None
    SMTP_FROM: str = "Sira MathLab <no-reply@localhost>"
    SMTP_STARTTLS: bool = True
    RESET_TOKEN_TTL_MINUTES: int = 60
    VERIFY_TOKEN_TTL_HOURS: int = 48

    # Messages du formulaire de contact : copie envoyée à cette adresse (facultatif)
    CONTACT_NOTIFY_EMAIL: str | None = None

    # SMS (codes de vérification par téléphone). "auto" : Orange si ORANGE_SMS_CLIENT_ID est défini,
    # sinon aucun envoi (en développement, le code est affiché dans les logs).
    SMS_PROVIDER: Literal["auto", "orange", "log"] = "auto"
    SMS_COUNTRY_CODE: str = "223"  # Mali
    # API SMS d'Orange (developer.orange.com > My Apps) : identifiants de l'application
    ORANGE_SMS_CLIENT_ID: str | None = None
    ORANGE_SMS_CLIENT_SECRET: str | None = None
    ORANGE_SMS_SENDER: str = "2230000"  # numéro d'envoi par défaut d'Orange Mali, sans le +
    ORANGE_SMS_SENDER_NAME: str | None = (
        None  # nom d'expéditeur approuvé par Orange (11 caractères max)
    )
    ORANGE_API_URL: str = "https://api.orange.com"
    SMS_CODE_TTL_MINUTES: int = 10
    SMS_DAILY_LIMIT: int = 300  # plafond de SMS par jour, tous numéros : protège le crédit SMS

    # Générateur d'exercices par IA (espace formateur). Sans clé : fonction désactivée (503).
    ANTHROPIC_API_KEY: str | None = None
    AI_MODEL: str = "claude-sonnet-5-5"
    AI_TIMEOUT_SECONDS: int = 60

    # Abonnement mensuel : 0 = désactivé
    SUBSCRIPTION_PRICE: float = 0.0
    SUBSCRIPTION_PERIOD_DAYS: int = 30

    # Licence d'école : prix annuel par élève (0 = formule non proposée sur la page Tarifs) et nombre
    # minimal de places facturées. La licence est ensuite créée par l'administration (page Écoles).
    LICENCE_PRICE_PER_STUDENT: float = 0.0
    LICENCE_MIN_SEATS: int = 30

    # Paiement mobile (Mali). Les numéros marchands sont affichés aux acheteurs ;
    # sans eux, un moyen « mobile_money » générique est proposé (l'admin communique le numéro).
    PAYMENT_CURRENCY: str = "XOF"
    ORANGE_MONEY_NUMBER: str | None = None
    MOOV_MONEY_NUMBER: str | None = None
    # Secret partagé avec un prestataire pour signer ses notifications (webhook). Vide = webhook désactivé.
    PAYMENT_WEBHOOK_SECRET: str | None = None
    # Paiement en ligne via CinetPay (Orange Money, Moov, carte) : actif quand clé API et site_id sont définis.
    # Identifiants dans le back-office CinetPay (Intégrations) ; la clé secrète vérifie les notifications.
    CINETPAY_API_KEY: str | None = None
    CINETPAY_SITE_ID: str | None = None
    CINETPAY_SECRET_KEY: str | None = None
    CINETPAY_BASE_URL: str = "https://api-checkout.cinetpay.com/v2"
    # Développement uniquement : CinetPay simulé (page de paiement factice, aucun argent). Refusé en production.
    CINETPAY_SIMULATION: bool = False
    # Rappels de fin d'abonnement (scripts/send_renewal_reminders.py) : jours avant l'échéance
    RENEWAL_REMINDER_DAYS: int = 3

    # Quiz chronométrés : marge pour la latence réseau
    QUIZ_TIME_GRACE_SECONDS: int = 15

    # Limitation des tentatives de connexion (par IP)
    LOGIN_RATE_LIMIT: int = 5
    LOGIN_RATE_WINDOW_SECONDS: int = 300

    # Double authentification (2FA). Administrateurs : obligatoire par défaut en production (None),
    # sinon facultative. Sans 2FA, un administrateur n'a que les droits d'un formateur.
    REQUIRE_ADMIN_2FA: bool | None = None
    TWO_FACTOR_ISSUER: str = "Sira MathLab"

    # Lecture du contenu par compte (contre l'aspiration automatique, voir rate_limit.user_rate_limit) :
    # leçons et exercices guidés confondus, élèves seulement (formateurs et administrateurs exemptés).
    CONTENT_READ_LIMIT: int = 120
    CONTENT_READ_WINDOW_SECONDS: int = 3600

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        extra="ignore",
    )

    # ------------------------------------------------------------------
    @property
    def is_production(self) -> bool:
        return self.ENVIRONMENT == "production"

    @property
    def cookie_secure(self) -> bool:
        if self.COOKIE_SECURE is not None:
            return self.COOKIE_SECURE
        return self.is_production

    @property
    def admin_2fa_required(self) -> bool:
        if self.REQUIRE_ADMIN_2FA is not None:
            return self.REQUIRE_ADMIN_2FA
        return self.is_production

    @property
    def cookie_settings(self) -> dict:
        """À utiliser pour set_cookie ET delete_cookie : mêmes attributs."""
        options: dict = {
            "httponly": True,
            "secure": self.cookie_secure,
            "samesite": self.COOKIE_SAMESITE,
            "path": "/",
        }
        if self.COOKIE_DOMAIN:
            options["domain"] = self.COOKIE_DOMAIN
        return options

    @property
    def refresh_cookie_path(self) -> str:
        """Le refresh token n'est envoyé qu'aux routes d'authentification."""
        return f"{self.API_PREFIX.rstrip('/')}/auth"

    # ------------------------------------------------------------------
    @model_validator(mode="after")
    def check_production(self):
        """Refuse de démarrer en production avec une configuration dangereuse."""
        if self.ENVIRONMENT != "production":
            return self

        problems = []
        if not self.cookie_secure:
            problems.append("COOKIE_SECURE doit être activé")
        if "*" in self.ALLOWED_HOSTS:
            problems.append("ALLOWED_HOSTS ne doit pas contenir '*'")
        if "*" in self.CORS_ORIGINS:
            problems.append("CORS_ORIGINS ne doit pas contenir '*'")
        if not self.REDIS_PASSWORD:
            problems.append("REDIS_PASSWORD est obligatoire")
        if not self.PUBLIC_URL.startswith("https://"):
            problems.append("PUBLIC_URL doit commencer par https:// (liens des e-mails)")
        if self.EMAIL_PROVIDER == "brevo" and not self.BREVO_API_KEY:
            problems.append("EMAIL_PROVIDER=brevo demande BREVO_API_KEY")
        if self.EMAIL_PROVIDER == "smtp" and not self.SMTP_HOST:
            problems.append("EMAIL_PROVIDER=smtp demande SMTP_HOST")
        if self.SMS_PROVIDER == "orange" and not (
            self.ORANGE_SMS_CLIENT_ID and self.ORANGE_SMS_CLIENT_SECRET
        ):
            problems.append(
                "SMS_PROVIDER=orange demande ORANGE_SMS_CLIENT_ID et ORANGE_SMS_CLIENT_SECRET"
            )
        if self.CINETPAY_SIMULATION:
            problems.append("CINETPAY_SIMULATION doit être désactivé en production")
        if (self.CINETPAY_API_KEY or self.CINETPAY_SITE_ID) and not (
            self.CINETPAY_API_KEY and self.CINETPAY_SITE_ID and self.CINETPAY_SECRET_KEY
        ):
            problems.append(
                "CinetPay demande CINETPAY_API_KEY, CINETPAY_SITE_ID et CINETPAY_SECRET_KEY ensemble"
            )
        if self.PAYMENT_WEBHOOK_SECRET and len(self.PAYMENT_WEBHOOK_SECRET) < 32:
            problems.append("PAYMENT_WEBHOOK_SECRET doit faire au moins 32 caractères")
        if problems:
            raise ValueError("Configuration de production invalide : " + " ; ".join(problems))
        return self


@lru_cache
def get_settings() -> Settings:
    return Settings()


# Compatibilité avec `from app.core.config import settings`
settings = get_settings()
