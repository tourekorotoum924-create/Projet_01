from redis.asyncio import Redis
from redis.asyncio.retry import Retry
from redis.backoff import NoBackoff

from app.core.config import settings

redis_client = Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    db=settings.REDIS_DB,
    password=settings.REDIS_PASSWORD,  # défini dans Settings mais jamais transmis avant
    decode_responses=True,
    socket_connect_timeout=2,
    socket_timeout=2,
    # Sans cela, redis-py réessaie avec une attente croissante (3 à 4 s par appel quand
    # Redis est arrêté). Une seule nouvelle tentative immédiate suffit pour une connexion coupée.
    retry=Retry(NoBackoff(), 1),
    health_check_interval=30,
)


async def ping_redis() -> bool:
    return bool(await redis_client.ping())


async def close_redis() -> None:
    # aclose() : redis-py >= 5.0.1
    await redis_client.aclose()
