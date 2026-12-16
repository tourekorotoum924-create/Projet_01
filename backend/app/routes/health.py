import logging

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from app.core.database import ping_database
from app.core.redis import ping_redis

logger = logging.getLogger(__name__)

router = APIRouter(tags=["Health"])


@router.get("/health")
async def health():
    status_map = {"mongo": False, "redis": False}

    try:
        await ping_database()
        status_map["mongo"] = True
    except Exception:
        logger.warning("Health check: MongoDB injoignable", exc_info=True)

    try:
        status_map["redis"] = await ping_redis()
    except Exception:
        logger.warning("Health check: Redis injoignable", exc_info=True)

    ok = all(status_map.values())
    return JSONResponse(
        status_code=200 if ok else 503,
        content={"status": "ok" if ok else "degraded", **status_map},
    )
