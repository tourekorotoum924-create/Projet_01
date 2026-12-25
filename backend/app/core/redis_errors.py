"""Répond 503 (et non 500) quand Redis est injoignable."""

import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from redis.exceptions import RedisError

logger = logging.getLogger("app.core.redis_errors")


def register_redis_error_handler(app: FastAPI) -> None:
    @app.exception_handler(RedisError)
    async def redis_unavailable(request: Request, exc: RedisError) -> JSONResponse:
        logger.error("Redis indisponible : %s", exc)
        return JSONResponse(
            status_code=503,
            content={
                "detail": "Service temporairement indisponible, réessayez dans un instant."
            },
            headers={"Retry-After": "5"},
        )
