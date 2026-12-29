from typing import Literal

from pydantic import BaseModel

# « choice » : QCM (options) ; « number » : l'élève tape une valeur (18, 2/3, √2…), corrigée au serveur
QuestionKind = Literal["choice", "number"]


class QuestionCreate(BaseModel):
    quiz_id: str

    question: str

    kind: QuestionKind = "choice"

    options: list[str] = []

    correct_answer: str

    explanation: str | None = None

    points: int = 1

    order: int = 1


class QuestionUpdate(BaseModel):
    quiz_id: str | None = None

    question: str | None = None

    kind: QuestionKind | None = None

    options: list[str] | None = None

    correct_answer: str | None = None

    explanation: str | None = None

    points: int | None = None

    order: int | None = None

    active: bool | None = None


# Réponse complète : réservée aux formateurs et administrateurs
class QuestionResponse(BaseModel):
    id: str

    quiz_id: str

    question: str

    kind: QuestionKind = "choice"

    options: list[str]

    correct_answer: str

    explanation: str | None = None

    points: int

    order: int

    active: bool

    created_at: str | None = None

    updated_at: str | None = None


# Réponse pour les étudiants : SANS correct_answer ni explanation
class QuestionPublic(BaseModel):
    id: str

    quiz_id: str

    question: str

    kind: QuestionKind = "choice"

    options: list[str]

    points: int

    order: int

    active: bool
