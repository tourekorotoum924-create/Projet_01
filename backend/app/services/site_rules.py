"""Règles du contenu du site (logo, liens, slugs) : fonctions pures, testables sans base."""

import base64
import re
import unicodedata
from urllib.parse import urlparse

MAX_LOGO_BYTES = 300_000
LOGO_MIMES = {"image/png", "image/jpeg", "image/webp", "image/svg+xml"}
_DATA_URI = re.compile(r"^data:(image/[a-z+.-]+);base64,([A-Za-z0-9+/=]+)$")


def slugify(text: str) -> str:
    """'Les suites numériques !' -> 'les-suites-numeriques' (max 80 caractères)."""
    ascii_text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text.lower()).strip("-")
    return slug[:80].strip("-")


def check_http_url(value: str) -> str:
    """Seuls http(s) sont acceptés : jamais javascript:, data: ni autre schéma."""
    value = value.strip()
    parsed = urlparse(value)
    if parsed.scheme not in ("http", "https") or not parsed.netloc or len(value) > 500:
        raise ValueError("URL http(s) invalide")
    return value


def check_logo_data_uri(value: str) -> str:
    """Logo envoyé depuis le navigateur : data URI image/png|jpeg|webp|svg, taille limitée."""
    match = _DATA_URI.match(value.strip())
    if not match or match.group(1) not in LOGO_MIMES:
        raise ValueError("Logo : formats acceptés PNG, JPEG, WebP ou SVG")
    try:
        raw = base64.b64decode(match.group(2), validate=True)
    except ValueError as exc:
        raise ValueError("Logo : encodage invalide") from exc
    if len(raw) > MAX_LOGO_BYTES:
        raise ValueError(f"Logo trop lourd (max {MAX_LOGO_BYTES // 1000} Ko)")
    return value.strip()
