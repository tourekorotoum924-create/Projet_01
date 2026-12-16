import pytest

from app.services.mobile_money import (
    normalize_method,
    normalize_phone,
    normalize_reference,
    sign,
    verify_signature,
)


@pytest.mark.parametrize(
    "raw",
    ["70123456", "70 12 34 56", "+223 70 12 34 56", "00223-70-12-34-56", "22370123456", "70.12.34.56"],
)
def test_phone_is_normalized(raw):
    assert normalize_phone(raw) == "+22370123456"


@pytest.mark.parametrize("raw", ["", "1234567", "123456789", "+33612345678", "abcdefgh"])
def test_bad_phone_is_rejected(raw):
    with pytest.raises(ValueError):
        normalize_phone(raw)


def test_reference_is_normalized():
    assert normalize_reference(" mp2412.ab 12 ") == "MP2412.AB12"


@pytest.mark.parametrize("raw", ["", "abc", "x" * 41, "AB CD!", "ab;drop"])
def test_bad_reference_is_rejected(raw):
    with pytest.raises(ValueError):
        normalize_reference(raw)


def test_methods():
    assert normalize_method(" Orange_Money ") == "orange_money"
    with pytest.raises(ValueError):
        normalize_method("bitcoin")


def test_signature_roundtrip_and_tampering():
    secret, body = "s" * 40, b'{"transaction_id":"x","status":"success","amount":10}'
    good = sign(secret, body)
    assert verify_signature(secret, body, good)
    assert verify_signature(secret, body, good.upper())
    assert not verify_signature(secret, body + b" ", good)  # corps modifié
    assert not verify_signature("autre" * 10, body, good)  # mauvais secret
    assert not verify_signature(secret, body, None)
    assert not verify_signature(secret, body, "")
    assert not verify_signature("", body, good)  # webhook sans secret : jamais accepté
