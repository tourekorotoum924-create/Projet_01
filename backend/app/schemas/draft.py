"""
Brouillons des élèves (zone de dessin et d'écriture à côté de chaque question).
Le format suit le composant Brouillon du frontend (version 2) : une page de 1000 unités
de large, des traits (listes de points x, y, pression) et des textes.
"""

import math
from datetime import datetime
from typing import Annotated, Literal

from pydantic import Field, field_validator, model_validator

from app.schemas.base import BaseSchema

MAX_ELEMENTS = 3000
MAX_POINTS_PAR_TRAIT = 1500
MAX_POINTS_TOTAL = 80_000  # environ 1,5 Mo en JSON : sous la limite de 2 Mo de Caddy
COULEUR = r"^#[0-9a-fA-F]{6}$"


def _coordonnee(valeur: float) -> float:
    # Un peu de marge autour de la page (1000 x 7500 unités au plus)
    if not math.isfinite(valeur) or not -500 <= valeur <= 8000:
        raise ValueError("Coordonnée hors de la page")
    return round(valeur, 1)


class DraftStroke(BaseSchema):
    type: Literal["trait"]
    outil: Literal["stylo", "gomme"]
    couleur: str = Field(pattern=COULEUR)
    epaisseur: float = Field(gt=0, le=20)
    points: list[tuple[float, float, float]] = Field(min_length=1, max_length=MAX_POINTS_PAR_TRAIT)

    @field_validator("points")
    @classmethod
    def arrondir(cls, points: list[tuple[float, float, float]]) -> list[tuple[float, float, float]]:
        # 0,1 unité suffit à l'œil et allège nettement le stockage
        return [
            (_coordonnee(x), _coordonnee(y), round(min(max(p, 0.0), 1.0), 2)) for x, y, p in points
        ]


class DraftText(BaseSchema):
    type: Literal["texte"]
    x: float
    y: float
    contenu: str = Field(min_length=1, max_length=4000)
    couleur: str = Field(pattern=COULEUR)
    taille: float = Field(ge=6, le=96)

    @field_validator("x", "y")
    @classmethod
    def dans_la_page(cls, valeur: float) -> float:
        return _coordonnee(valeur)


class DraftFormula(BaseSchema):
    """Écriture tapée au clavier mathématique (3/4, 2√3, 3^6 ≡ 1 [7]…).
    Seule l'écriture de l'élève est enregistrée : la mise en forme est recalculée à l'affichage."""

    type: Literal["formule"]
    x: float
    y: float
    source: str = Field(min_length=1, max_length=500)
    couleur: str = Field(pattern=COULEUR)
    taille: float = Field(ge=6, le=96)
    largeur: float = Field(gt=0, le=4000)
    hauteur: float = Field(gt=0, le=1000)

    @field_validator("x", "y")
    @classmethod
    def dans_la_page(cls, valeur: float) -> float:
        return _coordonnee(valeur)


DraftElement = Annotated[DraftStroke | DraftText | DraftFormula, Field(discriminator="type")]


class DraftData(BaseSchema):
    version: Literal[2] = 2
    fond: Literal["blanc", "quadrille", "ligne"] = "quadrille"
    hauteur: int = Field(default=750, ge=750, le=7500)
    elements: list[DraftElement] = Field(default_factory=list, max_length=MAX_ELEMENTS)

    @model_validator(mode="after")
    def taille_totale(self) -> "DraftData":
        total = sum(len(e.points) for e in self.elements if isinstance(e, DraftStroke))
        if total > MAX_POINTS_TOTAL:
            raise ValueError("Brouillon trop volumineux")
        return self


class DraftSaved(BaseSchema):
    question_id: str
    updated_at: datetime | None = None  # None : brouillon vide, donc supprimé


class DraftResponse(BaseSchema):
    question_id: str
    quiz_id: str
    data: dict
    updated_at: datetime
    # Renseignés pour une copie figée au moment où l'élève a envoyé ses réponses
    attempt_id: str | None = None
    submitted_at: datetime | None = None


class DraftStudentSummary(BaseSchema):
    user_id: str
    username: str | None = None
    questions: int  # nombre de questions avec un brouillon en cours
    attempts: int  # nombre de tentatives envoyées avec au moins un brouillon
    updated_at: datetime
