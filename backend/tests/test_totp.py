"""Calcul des codes TOTP (RFC 6238), sans base."""

import base64

from app.services import totp

# Secret des vecteurs de test de la RFC 6238 (SHA-1) : « 12345678901234567890 »
RFC_SECRET = base64.b32encode(b"12345678901234567890").decode()


def test_rfc_6238_vectors_on_six_digits():
    # Valeurs de la RFC (8 chiffres) réduites à 6 chiffres
    for t, expected in [
        (59, "287082"),
        (1111111109, "081804"),
        (1111111111, "050471"),
        (1234567890, "005924"),
        (2000000000, "279037"),
    ]:
        assert totp.code_at(RFC_SECRET, t // 30) == expected


def test_window_accepts_one_step_of_clock_drift():
    now = 1_700_000_000.0
    counter = totp.current_counter(now)
    for delta in (-1, 0, 1):
        assert (
            totp.matching_counter(RFC_SECRET, totp.code_at(RFC_SECRET, counter + delta), now)
            == counter + delta
        )
    assert totp.matching_counter(RFC_SECRET, totp.code_at(RFC_SECRET, counter + 3), now) is None


def test_badly_formed_codes_are_refused():
    for code in ("", "12345", "1234567", "abcdef", "12 34 5a"):
        assert totp.matching_counter(RFC_SECRET, code) is None
    # Les espaces saisis par l'utilisateur sont ignorés
    code = totp.code_at(RFC_SECRET, totp.current_counter())
    assert totp.matching_counter(RFC_SECRET, f"{code[:3]} {code[3:]}") is not None


def test_new_secret_and_uri():
    secret = totp.new_secret()
    assert len(secret) == 32 and secret.isalnum()
    assert totp.new_secret() != secret
    uri = totp.otpauth_uri(secret, "alice@example.com", "Sira Mathlab")
    assert uri.startswith("otpauth://totp/Sira%20Mathlab%3Aalice%40example.com?")
    assert f"secret={secret}" in uri and "issuer=Sira+Mathlab" in uri
