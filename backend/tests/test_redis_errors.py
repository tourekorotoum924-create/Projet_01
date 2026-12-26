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


async def test_login_and_refresh_answer_503_while_redis_is_down_then_recover(monkeypatch):
    """Redis arrêté : la connexion répond 503 (pas 500) ; Redis revenu : elle refonctionne sans redémarrage."""
    from app.core.redis import redis_client
    from tests.helpers import PASSWORD, login_with_role, new_client

    client = new_client()
    await login_with_role(client, "eleve", "student")

    async def down(*args, **kwargs):
        raise RedisConnectionError("Error 111 connecting to localhost:6379. Connection refused.")

    with monkeypatch.context() as m:
        m.setattr(redis_client, "get", down)
        m.setattr(redis_client, "exists", down)
        r = await new_client().post(
            "/api/auth/login", json={"email": "eleve@example.com", "password": PASSWORD}
        )
        assert r.status_code == 503 and r.headers["retry-after"] == "5"
        assert "indisponible" in r.json()["detail"]
        assert (await client.post("/api/auth/refresh")).status_code == 503

    r = await new_client().post(
        "/api/auth/login", json={"email": "eleve@example.com", "password": PASSWORD}
    )
    assert r.status_code == 200
    assert (await client.post("/api/auth/refresh")).status_code == 200
