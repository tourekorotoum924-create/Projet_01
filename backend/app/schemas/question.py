
from pydantic import BaseModel


class QuestionCreate(BaseModel):

    quiz_id: str

    question: str

    options: list[str]

    correct_answer: str

    explanation: str | None = None

    points: int = 1

    order: int = 1


class QuestionUpdate(BaseModel):

    quiz_id: str | None = None

    question: str | None = None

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

    options: list[str]

    points: int

    order: int

    active: bool
