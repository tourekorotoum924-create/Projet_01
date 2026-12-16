"""
Paiement mobile : fonctions pures (sans base), donc testables seules.

Parcours sans prestataire en ligne :
 1. l'acheteur crée un paiement (en attente) en choisissant Orange Money ou Moov Money ;
 2. il envoie le montant au numéro marchand, puis déclare la référence reçue par SMS et son numéro ;
 3. l'administration vérifie sur son compte marchand et confirme (écran « Paiements en attente »).
Avec un agrégateur, son webhook signé (HMAC-SHA256) confirme automatiquement à l'étape 3.
"""

import hashlib
import hmac
import re

from app.core.config import settings

# Moyens acceptés. « card » et « mobile_money » sont conservés pour les paiements existants.
METHOD_LABELS = {
    "orange_money": "Orange Money",
    "moov_money": "Moov Money",
    "mobile_money": "Mobile money",
    "bank_transfer": "Virement bancaire",
    "card": "Carte bancaire",
}

_REFERENCE = re.compile(r"^[A-Z0-9][A-Z0-9._-]{3,39}$")


def normalize_method(method: str) -> str:
    value = method.strip().lower()
    if value not in METHOD_LABELS:
        raise ValueError(f"Moyen de paiement inconnu : {method}")
    return value


def normalize_phone(raw: str) -> str:
    """Numéro malien -> « +223XXXXXXXX » (8 chiffres). Accepte espaces, points, tirets, 00223, 223, +223."""
    digits = re.sub(r"[\s.\-()]", "", raw.strip())
    if digits.startswith("+"):
        digits = digits[1:]
    elif digits.startswith("00"):
        digits = digits[2:]
    if digits.startswith("223") and len(digits) == 11:
        digits = digits[3:]
    if not re.fullmatch(r"\d{8}", digits):
        raise ValueError("Numéro invalide : 8 chiffres attendus (ex. 70 12 34 56)")
    return "+223" + digits


def normalize_reference(raw: str) -> str:
    """Référence de transaction : majuscules, sans espaces, 4 à 40 caractères (lettres, chiffres, . _ -)."""
    value = re.sub(r"\s+", "", raw).upper()
    if not _REFERENCE.fullmatch(value):
        raise ValueError("Référence invalide : 4 à 40 lettres ou chiffres")
    return value


def sign(secret: str, body: bytes) -> str:
    return hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()


def verify_signature(secret: str, body: bytes, signature: str | None) -> bool:
    """Comparaison en temps constant ; une signature absente ou mal formée est refusée."""
    if not secret or not signature:
        return False
    return hmac.compare_digest(sign(secret, body), signature.strip().lower())


def available_methods() -> list[dict]:
    """Moyens à proposer, selon la configuration. Sans numéro marchand : mobile money générique."""
    methods = []
    if settings.ORANGE_MONEY_NUMBER:
        methods.append(
            {"value": "orange_money", "label": METHOD_LABELS["orange_money"], "number": settings.ORANGE_MONEY_NUMBER}
        )
    if settings.MOOV_MONEY_NUMBER:
        methods.append(
            {"value": "moov_money", "label": METHOD_LABELS["moov_money"], "number": settings.MOOV_MONEY_NUMBER}
        )
    if not methods:
        methods.append({"value": "mobile_money", "label": METHOD_LABELS["mobile_money"], "number": None})
    return methods
