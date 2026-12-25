from fastapi import FastAPI
from fastapi.testclient import TestClient
from redis.exceptions import ConnectionError as RedisConnectionError

from app.core.redis_errors import register_redis_error_handler


def test_redis_down_returns_503():
    app = FastAPI()
    register_redis_error_handler(app)

    @app.get("/boom")
    async def boom():
        raise RedisConnectionError("Connection refused")

    response = TestClient(app, raise_server_exceptions=False).get("/boom")

    assert response.status_code == 503
    assert response.headers["retry-after"] == "5"
    assert "indisponible" in response.json()["detail"]
