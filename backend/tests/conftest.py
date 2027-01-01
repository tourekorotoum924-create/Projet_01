"""
Tests d'intégration : ils utilisent de vrais MongoDB et Redis
(en local : docker compose -f docker-compose.dev.yml up -d mongo redis).
Les réglages de test sont posés AVANT d'importer l'application.
"""

import os

os.environ["ENVIRONMENT"] = "test"
os.environ.setdefault("MONGO_URI", "mongodb://localhost:27017")
os.environ["DATABASE_NAME"] = "sira_mathlab_test"
os.environ["JWT_SECRET_KEY"] = "t" * 48
os.environ.setdefault("REDIS_HOST", "localhost")
os.environ["REDIS_DB"] = "15"
os.environ["SUBSCRIPTION_PRICE"] = "5"
os.environ["SUBSCRIPTION_PERIOD_DAYS"] = "30"
os.environ["LICENCE_PRICE_PER_STUDENT"] = "2500"
os.environ["LICENCE_MIN_SEATS"] = "30"
os.environ["PAYMENT_WEBHOOK_SECRET"] = "w" * 40
os.environ["ORANGE_MONEY_NUMBER"] = "+22370000000"

import pytest
import pytest_asyncio
from asgi_lifespan import LifespanManager
from httpx import ASGITransport, AsyncClient

from app.core.database import db
from app.core.redis import redis_client
from app.main import app
from app.services.email_service import OUTBOX
from tests.helpers import VALID_USER


async def _clean() -> None:
    for name in await db.list_collection_names():
        await db[name].delete_many({})
    await redis_client.flushdb()


@pytest_asyncio.fixture(scope="session", loop_scope="session", autouse=True)
async def lifespan():
    # La fermeture des connexions se fait à la fin de la session de tests
    async with LifespanManager(app):
        yield


@pytest_asyncio.fixture(autouse=True)
async def clean_state(lifespan):
    await _clean()
    OUTBOX.clear()
    yield


@pytest_asyncio.fixture
async def client(lifespan):
    # Un client par test = un jar de cookies vierge
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as c:
        yield c


@pytest.fixture
def valid_user() -> dict:
    return dict(VALID_USER)
