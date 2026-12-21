"""Double authentification (2FA) : code de l'application d'authentification, ou code de secours.

Base (document utilisateur) : totp_enabled, totp_secret, totp_recovery (empreintes SHA-256 des codes
de secours non utilisés), totp_enabled_at.
Redis :
  2fa_setup:{user_id}        secret en attente de confirmation (10 min)
  2fa_challenge:{empreinte}  connexion en attente du code (5 min, 5 essais) -> user_id
  2fa_last:{user_id}         dernier pas de temps accepté (un code ne sert qu'une fois)
"""

import hashlib
import secrets

from fastapi import HTTPException, status

from app.core.config import settings
from app.core.database import users_collection
from app.core.redis import redis_client
from app.core.security import check_login_allowed, record_failed_login, verify_password_async
from app.services import totp
from app.services.common import not_found, now, oid

SETUP_TTL = 600
CHALLENGE_TTL = 300
CHALLENGE_ATTEMPTS = 5
RECOVERY_CODES = 10
_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"  # sans 0/o, 1/l/i : faciles à recopier


def _digest(value: str) -> str:
    return hashlib.sha256(value.encode()).hexdigest()


def _normalize_recovery(code: str) -> str:
    return "".join(code.split()).replace("-", "").lower()


def _new_recovery_codes() -> list[str]:
    codes = []
    for _ in range(RECOVERY_CODES):
        raw = "".join(secrets.choice(_ALPHABET) for _ in range(10))
        codes.append(f"{raw[:5]}-{raw[5:]}")
    return codes


def _bad_code() -> HTTPException:
    return HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid two-factor code")


async def _user(user_id: str) -> dict:
    user = await users_collection.find_one({"_id": oid(user_id, "user id")})
    if not user:
        raise not_found("User")
    return user


async def _check_password(user: dict, password: str) -> None:
    if not await verify_password_async(password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Current password is incorrect"
        )


def is_required_for(user: dict) -> bool:
    return settings.admin_2fa_required and user.get("role") == "admin"


def status_of(user: dict) -> dict:
    return {
        "enabled": bool(user.get("totp_enabled")),
        "recovery_codes_left": len(user.get("totp_recovery") or []),
        "required": is_required_for(user),
    }


async def check_second_factor(user: dict, code: str) -> bool:
    """Code de l'application (une seule utilisation par pas de temps) ou code de secours (consommé)."""
    if not user.get("totp_enabled") or not code:
        return False
    user_id = str(user["_id"])
    counter = totp.matching_counter(user["totp_secret"], code)
    if counter is not None:
        last = await redis_client.get(f"2fa_last:{user_id}")
        if last is not None and counter <= int(last):
            return False  # code déjà utilisé (rejeu)
        await redis_client.set(
            f"2fa_last:{user_id}", counter, ex=totp.STEP_SECONDS * (2 * totp.WINDOW + 2)
        )
        return True
    digest = _digest(_normalize_recovery(code))
    # $pull atomique : un code de secours ne sert qu'une fois, même avec deux requêtes simultanées
    result = await users_collection.update_one(
        {"_id": user["_id"], "totp_recovery": digest}, {"$pull": {"totp_recovery": digest}}
    )
    return result.modified_count == 1


# ---------------------------------------------------------------- activation et désactivation


async def start_setup(user_id: str, password: str) -> dict:
    user = await _user(user_id)
    await _check_password(user, password)
    if user.get("totp_enabled"):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Two-factor already enabled"
        )
    secret = totp.new_secret()
    await redis_client.set(f"2fa_setup:{user_id}", secret, ex=SETUP_TTL)
    return {
        "secret": secret,
        # Nom affiché dans l'application d'authentification
        "otpauth_uri": totp.otpauth_uri(
            secret, user.get("email") or user.get("phone") or user["username"], settings.TWO_FACTOR_ISSUER
        ),
    }


async def enable(user_id: str, code: str) -> tuple[dict, list[str]]:
    """Confirme l'activation avec un premier code ; renvoie (utilisateur, codes de secours en clair)."""
    secret = await redis_client.get(f"2fa_setup:{user_id}")
    if not secret:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Setup expired, start again"
        )
    counter = totp.matching_counter(secret, code)
    if counter is None:
        raise _bad_code()
    codes = _new_recovery_codes()
    user = await _user(user_id)
    await users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "totp_enabled": True,
                "totp_secret": secret,
                "totp_recovery": [_digest(_normalize_recovery(c)) for c in codes],
                "totp_enabled_at": now(),
                "updated_at": now(),
            }
        },
    )
    await redis_client.delete(f"2fa_setup:{user_id}")
    await redis_client.set(
        f"2fa_last:{user_id}", counter, ex=totp.STEP_SECONDS * (2 * totp.WINDOW + 2)
    )
    return await _user(user_id), codes


async def disable(user_id: str, password: str, code: str) -> dict:
    user = await _user(user_id)
    await _check_password(user, password)
    if not user.get("totp_enabled"):
        return user
    if not await check_second_factor(user, code):
        raise _bad_code()
    await _clear(user)
    return await _user(user_id)


async def regenerate_recovery_codes(user_id: str, code: str) -> list[str]:
    user = await _user(user_id)
    if not await check_second_factor(user, code):
        raise _bad_code()
    codes = _new_recovery_codes()
    await users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "totp_recovery": [_digest(_normalize_recovery(c)) for c in codes],
                "updated_at": now(),
            }
        },
    )
    return codes


async def _clear(user: dict) -> None:
    await users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {"totp_enabled": False, "updated_at": now()},
            "$unset": {"totp_secret": "", "totp_recovery": "", "totp_enabled_at": ""},
        },
    )


async def admin_reset(user_id: str) -> None:
    """Téléphone perdu et codes de secours aussi : un administrateur désactive la 2FA du compte."""
    await _clear(await _user(user_id))


# ---------------------------------------------------------------- connexion en deux étapes


async def create_challenge(user_id: str) -> str:
    token = secrets.token_urlsafe(32)
    await redis_client.set(f"2fa_challenge:{_digest(token)}", user_id, ex=CHALLENGE_TTL)
    return token


async def complete_challenge(challenge: str, code: str) -> dict:
    """Vérifie le code de la connexion en attente ; renvoie l'utilisateur. Cinq essais au plus."""
    key = f"2fa_challenge:{_digest(challenge)}"
    user_id = await redis_client.get(key)
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Login expired, start again"
        )
    user = await _user(user_id)
    if not user.get("active", True):
        await redis_client.delete(key)
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account disabled")
    # 429 si trop d'échecs récents (mot de passe ou code), sur chacun des identifiants du compte
    from app.services.auth_service import login_keys

    keys = login_keys(user)
    for key in keys:
        await check_login_allowed(key)

    if await check_second_factor(user, code):
        await redis_client.delete(key)
        await redis_client.delete(f"{key}:attempts")
        return user

    attempts = await redis_client.incr(f"{key}:attempts")
    await redis_client.expire(f"{key}:attempts", CHALLENGE_TTL)
    for key in keys:  # compte bloqué 15 min après 5 échecs, comme pour le mot de passe
        await record_failed_login(key)
    if attempts >= CHALLENGE_ATTEMPTS:
        await redis_client.delete(key)
    raise _bad_code()
