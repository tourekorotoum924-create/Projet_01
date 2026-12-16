import pytest

from app.services.ai_exercises import GenerationError, build_prompt, parse_generated
from app.services.studio_stats import aggregate_course_stats, completion_rate, mean

META = {
    "q1": {"chapter_id": "A", "lesson_id": "l1", "text": "Q1"},
    "q2": {"chapter_id": "A", "lesson_id": "l1", "text": "Q2"},
    "q3": {"chapter_id": "B", "lesson_id": "l2", "text": "Q3"},
}


def att(user, *pairs):
    return {"user_id": user, "answers": [{"question_id": q, "is_correct": ok} for q, ok in pairs]}


def test_stats_chapitres_tries_du_plus_difficile():
    stats = aggregate_course_stats(
        [att("u1", ("q1", False), ("q3", True)), att("u2", ("q1", False), ("q3", True), ("zz", False))],
        META,
    )
    assert [c["chapter_id"] for c in stats["chapters"]] == ["A", "B"]
    assert stats["chapters"][0]["success_rate"] == 0.0
    assert stats["chapters"][0]["students"] == 2
    assert stats["chapters"][1]["success_rate"] == 100.0


def test_questions_difficiles_exigent_deux_reponses():
    stats = aggregate_course_stats([att("u1", ("q1", False), ("q2", False)), att("u2", ("q1", True))], META)
    ids = [q["question_id"] for q in stats["questions"]]
    assert ids == ["q1"]  # q2 n'a qu'une réponse
    assert stats["questions"][0]["error_rate"] == 50.0


def test_aucune_donnee():
    assert aggregate_course_stats([], META) == {"chapters": [], "questions": []}
    assert completion_rate(0, 0) == 0.0 and completion_rate(4, 1) == 25.0
    assert mean([]) is None and mean([10, 15]) == 12.5


GOOD = '[{"question":"2+2 ?","options":["3","4","5","6"],"correct_answer":"4","explanation":"2+2=4"}]'


def test_parse_json_brut_et_bloc_markdown():
    assert parse_generated(GOOD)[0]["correct_answer"] == "4"
    assert len(parse_generated("Voici :\n```json\n" + GOOD + "\n```")) == 1


def test_parse_rejette_reponse_hors_options_et_doublons():
    bad_answer = '[{"question":"x","options":["a","b"],"correct_answer":"c"}]'
    dup = '[{"question":"x","options":["a","a"],"correct_answer":"a"}]'
    for text in (bad_answer, dup, "pas de json", "[]", '{"a":1}'):
        with pytest.raises(GenerationError):
            parse_generated(text)


def test_parse_garde_les_valides_et_limite():
    mixed = '[{"question":"","options":["a","b"],"correct_answer":"a"},' + GOOD[1:]
    assert len(parse_generated(mixed)) == 1
    many = "[" + ",".join(GOOD[1:-1] for _ in range(15)) + "]"
    assert len(parse_generated(many)) == 10


def test_prompt_limite_le_contexte():
    p = build_prompt("limites", "Terminale C", 3, "moyenne", "x" * 20000)
    assert "x" * 6000 in p and "x" * 6001 not in p and "UNIQUEMENT" in p
