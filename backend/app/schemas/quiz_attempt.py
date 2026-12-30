from datetime import datetime

from pydantic import Field

from app.schemas.base import BaseSchema


class QuizAttemptCreate(BaseSchema):
    quiz_id: str
    user_id: str


class SubmittedAnswer(BaseSchema):
    question_id: str
    selected_answer: str


class QuizSubmit(BaseSchema):
    answers: list[SubmittedAnswer]


class QuestionCorrection(BaseSchema):
    question_id: str
    question: str
    selected_answer: str | None = None
    is_correct: bool
    # Bonne réponse et explication : seulement quand le quiz est réussi
    correct_answer: str | None = None
    explanation: str | None = None


class QuizAttemptResponse(BaseSchema):
    id: str
    score: float
    max_score: float
    percentage: float
    passed: bool
    submitted_at: datetime
    attempts_used: int = 0
    attempts_allowed: int = 0
    corrections: list[QuestionCorrection] = Field(default_factory=list)


# État de l'élève sur un quiz, lu à l'ouverture de la page
class QuizStatusResponse(BaseSchema):
    attempts_used: int
    attempts_allowed: int
    passed: bool
    last_percentage: float | None = None
    best_percentage: float | None = None
    exhausted: bool
    practice_ready: bool


# Départ d'un quiz chronométré
class QuizAttemptStartResponse(BaseSchema):
    attempt_id: str
    quiz_id: str
    started_at: datetime
    deadline: datetime | None = None
    time_limit: int | None = None
    server_time: datetime  # le navigateur s'en sert pour compter le temps restant sans dépendre de son horloge
