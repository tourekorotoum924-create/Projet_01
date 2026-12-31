"""Protection du contenu contre l'aspiration et l'entraînement d'IA.

- exercices guidés servis par l'API aux seuls comptes connectés (plus dans les fichiers publics) ;
- limite de lecture par compte (leçons et exercices guidés) ;
- robots.txt, déclaration TDMRep et blocage des robots d'IA dans Caddy.

Ces tests demandent Redis (pas MongoDB). Le parcours complet avec une vraie leçon est dans
test_content_protection_flow.py.
"""

import json
import os
import re
from pathlib import Path

os.environ.setdefault("ENVIRONMENT", "test")
os.environ.setdefault("MONGO_URI", "mongodb://localhost:27017")
os.environ.setdefault("DATABASE_NAME", "sira_mathlab_test")
os.environ.setdefault("JWT_SECRET_KEY", "t" * 48)
os.environ.setdefault("REDIS_HOST", "localhost")
os.environ.setdefault("REDIS_DB", "15")

import pytest
import pytest_asyncio
from fastapi import Depends, FastAPI, Header
from httpx import ASGITransport, AsyncClient

from app.core.rate_limit import user_rate_limit
from app.core.redis import redis_client
from app.core.security import get_current_user_payload
from app.routes import tutorials
from app.services.guided_service import get_guide, guided_paths
from scripts.data.tutorial_links import GUIDED

ROOT = Path(__file__).resolve().parents[2]
FRONTEND = ROOT / "frontend"


async def fake_payload(
    x_user: str = Header(default="eleve"), x_role: str = Header(default="student")
):
    """Remplace l'authentification : l'utilisateur est choisi par les en-têtes de la requête."""
    return {"sub": x_user, "role": x_role}


limited = user_rate_limit("test", 3, 60)


def make_app() -> FastAPI:
    app = FastAPI()
    app.include_router(tutorials.router, prefix="/api")

    @app.get("/api/lecture")
    async def lecture(payload: dict = Depends(limited)):
        return {"ok": True, "user": payload["sub"]}

    app.dependency_overrides[get_current_user_payload] = fake_payload
    return app


@pytest_asyncio.fixture
async def client():
    await redis_client.flushdb()
    async with AsyncClient(transport=ASGITransport(app=make_app()), base_url="http://test") as c:
        yield c
    await redis_client.flushdb()


# ---------- Exercices guidés servis par l'API ----------


def test_every_guided_chapter_is_served_and_matches_the_catalog():
    assert guided_paths() == sorted(GUIDED)
    for path in GUIDED:
        guide = get_guide(path)
        assert guide["path"] == path
        assert guide["problems"], path
        for problem in guide["problems"]:
            assert problem["id"] and problem["statement"] and problem["steps"], (
                path,
                problem["id"],
            )


def test_course_links_open_an_exercise_that_the_api_serves():
    for name in ("algebre", "analyse", "arithmetique", "geometrie"):
        course = __import__(f"scripts.data.{name}_terminale_c.course", fromlist=["TUTORIALS"])
        for links in course.TUTORIALS.values():
            for link in links.values():
                if "?ex=" in link:
                    path, exercise = link.split("?ex=")
                    assert exercise in {p["id"] for p in get_guide(path)["problems"]}, link


async def test_guided_chapter_requires_a_session():
    # Vraie application, vraie authentification : sans cookie, rien n'est servi
    from app.main import app

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as anonymous:
        r = await anonymous.get("/api/tutorials/guided/algebre/suites")
    assert r.status_code == 401


async def test_guided_chapter_is_served_to_a_logged_in_user(client):
    r = await client.get("/api/tutorials/guided/algebre/second-degre")
    assert r.status_code == 200
    body = r.json()
    assert body["path"] == "algebre/second-degre"
    assert [p["id"] for p in body["problems"]] == ["ex1", "ex2", "ex3", "erreur", "bronze", "argent"]
    assert (await client.get("/api/tutorials/guided/inconnu/x")).status_code == 404
    assert (await client.get("/api/tutorials/guided/../../etc/passwd")).status_code == 404


# ---------- Limite de lecture par compte ----------


async def test_reading_is_limited_per_account(client):
    for _ in range(3):
        assert (await client.get("/api/lecture")).status_code == 200
    r = await client.get("/api/lecture")
    assert r.status_code == 429
    assert int(r.headers["Retry-After"]) > 0
    assert "Lecture trop rapide" in r.json()["detail"]
    # Un autre compte, même depuis la même adresse IP, n'est pas touché
    assert (await client.get("/api/lecture", headers={"X-User": "autre"})).status_code == 200


async def test_instructors_and_admins_are_not_limited(client):
    for role in ("instructor", "admin"):
        for _ in range(10):
            r = await client.get("/api/lecture", headers={"X-User": role, "X-Role": role})
            assert r.status_code == 200


async def test_guided_chapters_count_in_the_content_limit(client, monkeypatch):
    from app.core.config import settings

    monkeypatch.setattr(settings, "CONTENT_READ_LIMIT", 2)
    for _ in range(2):
        assert (await client.get("/api/tutorials/guided/analyse/limites")).status_code == 200
    assert (await client.get("/api/tutorials/guided/analyse/limites")).status_code == 429


# ---------- Fichiers publics (robots.txt, TDMRep, Caddy) ----------

needs_frontend = pytest.mark.skipif(
    not FRONTEND.exists(), reason="frontend absent (image de l'API seule)"
)
TRAINING_BOTS = [
    "GPTBot",
    "ClaudeBot",
    "CCBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bytespider",
]


@needs_frontend
def test_robots_txt_refuses_ai_training_but_not_search_engines():
    text = (FRONTEND / "public/robots.txt").read_text(encoding="utf-8")
    groups = re.split(r"\n\s*\n", text)
    blocked = next(g for g in groups if "User-agent: GPTBot" in g)
    for bot in TRAINING_BOTS:
        assert f"User-agent: {bot}\n" in blocked
    assert "Disallow: /\n" in blocked + "\n"
    assert "Googlebot" not in text  # la recherche Google reste permise
    everyone = next(g for g in groups if "User-agent: *" in g)
    assert "Disallow: /api/" in everyone and "Allow: /" in everyone


@needs_frontend
def test_tdmrep_declares_the_reservation_everywhere():
    data = json.loads((FRONTEND / "public/.well-known/tdmrep.json").read_text(encoding="utf-8"))
    assert data == [{"location": "/*", "tdm-reservation": 1}]


@needs_frontend
def test_caddy_sends_tdmrep_header_and_blocks_ai_bots_before_serving():
    caddy = (FRONTEND / "Caddyfile").read_text(encoding="utf-8")
    assert 'tdm-reservation "1"' in caddy
    matcher = re.search(r"header_regexp User-Agent \(\?i\)\(([^)]*)\)", caddy).group(1).split("|")
    for bot in ("GPTBot", "ClaudeBot", "CCBot", "Bytespider"):
        assert bot in matcher
    assert "Googlebot" not in matcher
    assert "not path /robots.txt /.well-known/tdmrep.json" in caddy
    # Dans chaque bloc handle, le refus vient avant le service du contenu
    api = caddy[caddy.index("handle /api/*") :]
    assert api.index("respond @aibots") < api.index("reverse_proxy")
    site = caddy[caddy.index("\thandle {") :]
    assert site.index("respond @aibots") < site.index("file_server")
