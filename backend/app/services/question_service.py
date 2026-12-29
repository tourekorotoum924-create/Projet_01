from random import SystemRandom

from fastapi import HTTPException, status

from app.core.database import drafts_collection, questions_collection, quizzes_collection
from app.schemas.question import QuestionCreate, QuestionUpdate
from app.services.common import not_found, now, oid, serialize, to_list
from app.services.numeric_answer import UnreadableAnswer, read_number


def _invalid(detail: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=detail)


def _validate_choices(options: list[str], correct_answer: str) -> None:
    if len(options) < 2 or len(set(options)) != len(options):
        raise _invalid("options must contain at least 2 distinct choices")
    if correct_answer not in options:
        raise _invalid("correct_answer must be one of the options")


def _validate_answer(kind: str, options: list[str], correct_answer: str) -> None:
    if kind == "number":
        # Réponse numérique : pas d'options, et une bonne réponse que le correcteur sait lire
        if options:
            raise _invalid("a number question has no options")
        try:
            read_number(correct_answer)
        except UnreadableAnswer:
            raise _invalid("correct_answer must be a number such as 18, 2/3 or sqrt(2)") from None
        return
    _validate_choices(options, correct_answer)


def _validate_points(points: int | None) -> None:
    if points is not None and points < 1:
        raise _invalid("points must be at least 1")


async def create_question(data: QuestionCreate) -> str:
    if not await quizzes_collection.find_one({"_id": oid(data.quiz_id, "quiz id")}):
        raise not_found("Quiz")
    _validate_answer(data.kind, data.options, data.correct_answer)
    _validate_points(data.points)

    doc = {
        "quiz_id": data.quiz_id,
        "question": data.question.strip(),
        "kind": data.kind,
        "options": data.options,
        "correct_answer": data.correct_answer,
        "explanation": data.explanation,
        "points": data.points,
        "order": data.order,
        "active": True,
        # QuestionResponse déclare des dates en texte
        "created_at": now().isoformat(),
        "updated_at": None,
    }
    result = await questions_collection.insert_one(doc)
    return str(result.inserted_id)


async def get_question(question_id: str) -> dict | None:
    return serialize(await questions_collection.find_one({"_id": oid(question_id, "question id")}))


async def update_question(question_id: str, data: QuestionUpdate) -> bool:
    current = await questions_collection.find_one({"_id": oid(question_id, "question id")})
    if not current:
        return False

    changes = data.model_dump(exclude_unset=True, exclude_none=True)
    if "quiz_id" in changes and not await quizzes_collection.find_one(
        {"_id": oid(changes["quiz_id"], "quiz id")}
    ):
        raise not_found("Quiz")

    # La bonne réponse doit rester valable (dans les options, ou lisible), même après modification partielle
    if {"options", "correct_answer", "kind"} & changes.keys():
        kind = changes.get("kind", current.get("kind", "choice"))
        if kind == "number" and "options" not in changes:
            changes["options"] = []
        _validate_answer(
            kind,
            changes.get("options", current["options"]),
            changes.get("correct_answer", current["correct_answer"]),
        )
    _validate_points(changes.get("points"))
    if not changes:
        return True

    changes["updated_at"] = now().isoformat()
    await questions_collection.update_one({"_id": current["_id"]}, {"$set": changes})
    return True


async def delete_question(question_id: str) -> bool:
    result = await questions_collection.delete_one({"_id": oid(question_id, "question id")})
    if result.deleted_count:
        await drafts_collection.delete_many({"question_id": question_id})
    return result.deleted_count > 0


async def list_questions() -> list[dict]:
    cursor = questions_collection.find({}).sort([("quiz_id", 1), ("order", 1)])
    return [serialize(q) for q in await to_list(cursor)]


_random = SystemRandom()


def shuffled(options: list[str]) -> list[str]:
    """Les choix dans un ordre au hasard : la place de la bonne réponse ne doit rien révéler."""
    copy = list(options)
    _random.shuffle(copy)
    return copy


async def list_questions_by_quiz(quiz_id: str) -> list[dict]:
    cursor = questions_collection.find({"quiz_id": quiz_id}).sort("order", 1)
    return [serialize(q) for q in await to_list(cursor)]
