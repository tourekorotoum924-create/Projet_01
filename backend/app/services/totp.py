"""Codes à usage unique basés sur le temps (TOTP, RFC 6238) : ceux des applications Google Authenticator,
Microsoft Authenticator, FreeOTP, Aegis… Bibliothèque standard uniquement.

Code à 6 chiffres, pas de 30 s, HMAC-SHA1 (les réglages que toutes les applications comprennent).
"""

import base64
import hashlib
import hmac
import secrets
import struct
import time
from urllib.parse import quote, urlencode

STEP_SECONDS = 30
DIGITS = 6
# Décalage d'horloge toléré entre le téléphone et le serveur : un pas avant ou après
WINDOW = 1


def new_secret() -> str:
    """Secret aléatoire de 160 bits, en base32 (ce que l'utilisateur saisit ou scanne)."""
    return base64.b32encode(secrets.token_bytes(20)).decode().rstrip("=")


def _key(secret: str) -> bytes:
    padded = secret.upper() + "=" * (-len(secret) % 8)
    return base64.b32decode(padded)


def code_at(secret: str, counter: int) -> str:
    digest = hmac.new(_key(secret), struct.pack(">Q", counter), hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    value = struct.unpack(">I", digest[offset : offset + 4])[0] & 0x7FFFFFFF
    return str(value % 10**DIGITS).zfill(DIGITS)


def current_counter(now: float | None = None) -> int:
    return int((time.time() if now is None else now) // STEP_SECONDS)


def matching_counter(secret: str, code: str, now: float | None = None) -> int | None:
    """Pas de temps auquel correspond `code` (fenêtre ±1), ou None. Comparaison en temps constant."""
    code = "".join(code.split())
    if len(code) != DIGITS or not code.isdigit():
        return None
    base = current_counter(now)
    found = None
    for counter in range(base - WINDOW, base + WINDOW + 1):
        if hmac.compare_digest(code_at(secret, counter), code):
            found = counter
    return found


def otpauth_uri(secret: str, account: str, issuer: str) -> str:
    """Adresse à mettre dans le QR code (format Key Uri de Google Authenticator)."""
    label = quote(f"{issuer}:{account}")
    query = urlencode(
        {"secret": secret, "issuer": issuer, "digits": DIGITS, "period": STEP_SECONDS}
    )
    return f"otpauth://totp/{label}?{query}"
