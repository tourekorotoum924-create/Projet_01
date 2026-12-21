import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.core.config import settings
from app.core.database import close_database, ensure_indexes, ping_database
from app.core.redis import close_redis, ping_redis

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Échec rapide : mieux vaut ne pas démarrer que répondre 500 à chaque requête
    await ping_database()
    await ensure_indexes()

    # Ménage : inscriptions par téléphone jamais confirmées (ne doit pas empêcher le démarrage)
    from app.services.auth_service import purge_unconfirmed_signups

    try:
        removed = await purge_unconfirmed_signups()
        if removed:
            logger.info("%s inscription(s) par téléphone non confirmée(s) supprimée(s)", removed)
    except Exception:
        logger.exception("Nettoyage des inscriptions non confirmées impossible")

    try:
        await ping_redis()
    except Exception:
        if settings.is_production:
            raise
        logger.warning("Redis indisponible : limitation de débit et cache désactivés")

    yield

    await close_redis()
    await close_database()
