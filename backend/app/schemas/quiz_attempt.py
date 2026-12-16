from datetime import datetime

from app.schemas.base import BaseSchema


class QuizAttemptCreate(BaseSchema):
    quiz_id: str
    user_id: str


class SubmittedAnswer(BaseSchema):
    question_id: str
    selected_answer: str


class QuizSubmit(BaseSchema):
    answers: list[SubmittedAnswer]


class QuizAttemptResponse(BaseSchema):
    id: str
    score: float
    max_score: float
    percentage: float
    passed: bool
    submitted_at: datetime


# Départ d'un quiz chronométré
class QuizAttemptStartResponse(BaseSchema):
    attempt_id: str
    quiz_id: str
    started_at: datetime
    deadline: datetime | None = None
    time_limit: int | None = None
    server_time: datetime  # le navigateur s'en sert pour compter le temps restant sans dépendre de son horloge
