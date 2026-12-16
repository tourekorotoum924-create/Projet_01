import logging
from collections.abc import Callable

from fastapi import Depends, HTTPException, Request, status
from redis.exceptions import RedisError

from app.core.config import settings
from app.core.redis import redis_client
from app.core.security import get_current_user_payload

logger = logging.getLogger(__name__)


async def _count(key: str, window_seconds: int) -> int:
    """Incrémente le compteur `key` (créé avec une expiration de `window_seconds`) et renvoie sa valeur."""
    # SET NX EX + INCR dans une transaction : la clé a toujours une expiration
    async with redis_client.pipeline(transaction=True) as pipe:
        pipe.set(key, 0, ex=window_seconds, nx=True)
        pipe.incr(key)
        _, count = await pipe.execute()
    return count


async def _too_many(key: str, detail: str) -> HTTPException:
    retry_after = max(await redis_client.ttl(key), 1)
    return HTTPException(
        status_code=status.HTTP_429_TOO_MANY_REQUESTS,
        detail=detail,
        headers={"Retry-After": str(retry_after)},
    )


def rate_limit(name: str, limit: int, window_seconds: int):
    """
    Dépendance FastAPI : au plus `limit` appels par `window_seconds` et par IP.

    Derrière un reverse proxy, lance uvicorn avec --proxy-headers et
    --forwarded-allow-ips, sinon toutes les personnes partagent l'IP du proxy.
    """

    async def dependency(request: Request) -> None:
        ip = request.client.host if request.client else "inconnue"
        key = f"rl:{name}:{ip}"

        try:
            if await _count(key, window_seconds) > limit:
                raise await _too_many(key, "Trop de tentatives. Réessaie plus tard.")
        except RedisError:
            # Redis indisponible : on laisse passer plutôt que de bloquer la connexion
            logger.warning("Limitation de débit ignorée : Redis indisponible")

    return dependency


EXEMPT_ROLES = ("instructor", "admin")


def user_rate_limit(
    name: str, limit: int | Callable[[], int], window_seconds: int | Callable[[], int]
):
    """
    Dépendance FastAPI : au plus `limit` lectures par `window_seconds` et par COMPTE (pas par IP), pour
    freiner l'aspiration du contenu par un script connecté. Renvoie le payload du jeton, comme
    get_current_user_payload, qu'elle remplace donc dans la route.

    Formateurs et administrateurs ne sont pas limités (relecture, édition). Un dépassement est journalisé
    (avec l'identifiant du compte) pour repérer les comptes suspects. `limit` et `window_seconds` peuvent
    être des fonctions, lues à chaque requête (réglages modifiables sans redémarrer, et dans les tests).
    """

    async def dependency(payload: dict = Depends(get_current_user_payload)) -> dict:
        if payload.get("role") in EXEMPT_ROLES:
            return payload
        max_reads = limit() if callable(limit) else limit
        window = window_seconds() if callable(window_seconds) else window_seconds
        user_id = payload.get("sub", "inconnu")
        key = f"rl:{name}:user:{user_id}"
        try:
            count = await _count(key, window)
            if count > max_reads:
                if count == max_reads + 1:  # une seule ligne de journal par fenêtre
                    logger.warning(
                        "Limite de lecture dépassée : compte %s (%s lectures en %s s)",
                        user_id,
                        max_reads,
                        window,
                    )
                raise await _too_many(
                    key,
                    "Lecture trop rapide : tu as atteint la limite de pages pour l'instant. "
                    "Réessaie un peu plus tard.",
                )
        except RedisError:
            logger.warning("Limitation de lecture ignorée : Redis indisponible")
        return payload

    return dependency


# Lecture du contenu pédagogique (leçons et exercices guidés confondus) : une seule limite par compte
read_content = user_rate_limit(
    "content", lambda: settings.CONTENT_READ_LIMIT, lambda: settings.CONTENT_READ_WINDOW_SECONDS
)
