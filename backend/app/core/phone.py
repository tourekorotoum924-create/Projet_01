"""Numéros de téléphone : tout est enregistré au format international (+22370123456)."""

import re
from typing import Annotated

from pydantic import AfterValidator

from app.core.config import settings


def normaliser_telephone(valeur: str) -> str:
    """« 70 12 34 56 », « +223 70-12-34-56 », « 0022370123456 » → « +22370123456 ».

    Lève ValueError si le numéro n'est pas un numéro mobile valide pour le pays configuré."""
    brut = (valeur or "").strip()
    chiffres = re.sub(r"[\s.\-()/]", "", brut)
    if chiffres.startswith("+"):
        chiffres = chiffres[1:]
    elif chiffres.startswith("00"):
        chiffres = chiffres[2:]
    if not chiffres.isdigit():
        raise ValueError("Numéro de téléphone invalide")

    pays = settings.SMS_COUNTRY_CODE
    if pays == "223":
        # Mali : 8 chiffres ; les mobiles commencent par 5 à 9 (les fixes en 2 ne reçoivent pas de SMS)
        if len(chiffres) == 8:
            chiffres = pays + chiffres
        if not re.fullmatch(r"223[5-9]\d{7}", chiffres):
            raise ValueError("Numéro de téléphone invalide : 8 chiffres attendus (ex. 70 12 34 56)")
    else:
        if not chiffres.startswith(pays):
            chiffres = pays + chiffres.lstrip("0")
        if not 8 <= len(chiffres) <= 15:
            raise ValueError("Numéro de téléphone invalide")
    return f"+{chiffres}"


def masquer_telephone(telephone: str) -> str:
    """« +22370123456 » → « +223 •• •• 34 56 » (pour les messages affichés)."""
    return f"{telephone[:4]} •• •• {telephone[-4:-2]} {telephone[-2:]}"


Telephone = Annotated[str, AfterValidator(normaliser_telephone)]
