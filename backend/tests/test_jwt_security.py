"""Jetons JWT (PyJWT) : signature, algorithme imposé, expiration, champs obligatoires. Sans base."""

import os
from datetime import UTC, datetime, timedelta

os.environ.setdefault("MONGO_URI", "mongodb://localhost:27017")
os.environ.setdefault("DATABASE_NAME", "sira_mathlab_test")
os.environ.setdefault("JWT_SECRET_KEY", "t" * 48)

import jwt
import pytest
from fastapi import HTTPException

from app.core.config import settings
from app.core.security import create_access_token, decode_token

CLAIMS = {"sub": "64b000000000000000000000", "sid": "s1", "role": "student", "roles": ["student"]}


def test_round_trip():
    payload = decode_token(create_access_token(CLAIMS))
    assert payload["sub"] == CLAIMS["sub"] and payload["type"] == "access" and payload["jti"]


def _rejected(token: str) -> None:
    with pytest.raises(HTTPException) as exc:
        decode_token(token)
    assert exc.value.status_code == 401


def test_unsigned_token_is_rejected():
    _rejected(jwt.encode({**CLAIMS, "type": "access", "exp": 9999999999}, None, algorithm="none"))


def test_token_signed_with_another_key_is_rejected():
    _rejected(
        jwt.encode({**CLAIMS, "type": "access", "exp": 9999999999}, "x" * 48, algorithm="HS256")
    )


def test_token_with_another_algorithm_is_rejected():
    other = "HS512" if settings.JWT_ALGORITHM != "HS512" else "HS256"
    _rejected(
        jwt.encode(
            {**CLAIMS, "type": "access", "exp": 9999999999},
            settings.JWT_SECRET_KEY,
            algorithm=other,
        )
    )


def test_tampered_token_is_rejected():
    token = create_access_token(CLAIMS)
    header, body, signature = token.split(".")
    _rejected(f"{header}.{body}.{signature[:-2]}{'AA' if signature[-2:] != 'AA' else 'BB'}")


def test_expired_token_is_rejected():
    _rejected(create_access_token(CLAIMS, expires_delta=timedelta(seconds=-1)))


def test_token_without_required_claims_is_rejected():
    exp = datetime.now(UTC) + timedelta(minutes=5)
    _rejected(
        jwt.encode(
            {"type": "access", "exp": exp},
            settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
    )
