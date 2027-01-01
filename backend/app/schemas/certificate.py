import re
import unicodedata
from datetime import datetime

from pydantic import Field, field_validator

from app.schemas.base import BaseSchema


class CertificateResponse(BaseSchema):
    id: str
    user_id: str
    course_id: str
    certificate_number: str
    issued_at: datetime
    course_title: str | None = None
    # Nom complet imprimé sur l'attestation ; None tant que l'élève ne l'a pas donné
    holder_name: str | None = None


_SEPARATORS = " '-."


class HolderNameUpdate(BaseSchema):
    full_name: str = Field(max_length=80)

    @field_validator("full_name")
    @classmethod
    def clean(cls, value: str) -> str:
        value = unicodedata.normalize("NFC", value).replace("’", "'")
        value = re.sub(r"\s+", " ", value).strip()
        # Les accents combinants (catégorie M) restent permis : certains n'ont pas de forme composée (ɛ́, ɔ̀)
        if not all(
            c.isalpha() or c in _SEPARATORS or unicodedata.category(c).startswith("M")
            for c in value
        ):
            raise ValueError("Le nom ne peut contenir que des lettres, des espaces, des tirets et des apostrophes.")
        if len([word for word in value.split(" ") if any(c.isalpha() for c in word)]) < 2:
            raise ValueError("Écris ton prénom et ton nom.")
        return value


class HolderNameResponse(BaseSchema):
    # Nom enregistré (None : pas encore donné)
    full_name: str | None = None
    # Proposition pour le formulaire : prénom et nom du fichier de l'école, s'ils existent
    suggestion: str | None = None


# Vérification publique d'un numéro de certificat
class CertificateVerifyResponse(BaseSchema):
    valid: bool
    certificate_number: str
    course_title: str | None = None
    holder: str | None = None
    issued_at: datetime
