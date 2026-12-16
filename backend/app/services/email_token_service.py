"""Jetons à usage unique (vérification d'adresse, réinitialisation de mot de passe) stockés dans Redis."""

import hashlib
import secrets

from app.core.redis import redis_client


def _key(kind: str, token: str) -> str:
    # Seule l'empreinte est stockée : une fuite de Redis ne donne pas de jetons utilisables
    return f"emailtoken:{kind}:{hashlib.sha256(token.encode()).hexdigest()}"


async def create_token(kind: str, user_id: str, ttl_seconds: int) -> str:
    token = secrets.token_urlsafe(32)
    await redis_client.set(_key(kind, token), user_id, ex=ttl_seconds)
    return token


async def consume_token(kind: str, token: str) -> str | None:
    """Lit ET supprime le jeton en une opération atomique : impossible de l'utiliser deux fois."""
    return await redis_client.getdel(_key(kind, token))
