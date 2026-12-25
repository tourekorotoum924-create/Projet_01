"""Remédiation : règles pures, sans base de données."""

from app.services.remediation import build_steps, extract_tutorials, missed_by_chapter, next_step


def _attempt(*answers):
    return {"answers": [{"question_id": q, "is_correct": ok} for q, ok in answers]}


def test_only_the_last_answer_counts():
    chapters = {"q1": "ch1", "q2": "ch1", "q3": "ch2"}
    attempts = [
        _attempt(("q1", False), ("q2", False), ("q3", False)),
        _attempt(("q1", True), ("q3", False)),  # q1 corrigée ; q2 pas repassée ; q3 toujours fausse
    ]
    assert missed_by_chapter(attempts, chapters) == {"ch1": ["q2"], "ch2": ["q3"]}
    assert missed_by_chapter([_attempt(("q1", False)), _attempt(("q1", True))], chapters) == {}


def test_unknown_questions_are_ignored():
    assert missed_by_chapter([_attempt(("deleted", False))], {"q1": "ch1"}) == {}


def test_tutorials_from_lesson_lines():
    contents = [
        "Exercice 1\nTutoriel : algebre/suites?ex=ex2\n—— SOLUTION ——\n…",
        "Exercice 2\nTutoriel : algebre/suites?ex=ex3\nTutoriel : congruence/periodicite\n",
        "Le mot Tutoriel : dans une phrase ne compte pas",
        None,
    ]
    assert extract_tutorials(contents) == ["algebre/suites", "congruence/periodicite"]
    assert extract_tutorials(["Tutoriel : a\nTutoriel : b\nTutoriel : c\nTutoriel : d"]) == [
        "a",
        "b",
        "c",
    ]


def test_steps_and_next_step():
    common = {
        "lessons": [{"id": "l1", "title": "Cours"}],
        "missed": ["q1", "q2"],
        "quizzes": [{"quiz_id": "z", "title": "Quiz", "attempts_left": 2, "max_attempts": 3}],
    }
    steps = build_steps(tutorials=["algebre/suites"], practiced=set(), done={}, **common)
    assert [s["key"] for s in steps] == ["lesson", "tutorial", "practice", "quiz"]
    assert next_step(steps) == "lesson"

    steps = build_steps(tutorials=[], practiced={"q1"}, done={"lesson": 1}, **common)
    assert [s["key"] for s in steps] == [
        "lesson",
        "practice",
        "quiz",
    ]  # pas de tutoriel : étape absente
    practice = steps[1]
    assert (practice["solved"], practice["total"], practice["done"]) == (1, 2, False)
    assert next_step(steps) == "practice"

    steps = build_steps(tutorials=[], practiced={"q1", "q2"}, done={"lesson": 1}, **common)
    assert next_step(steps) == "quiz"
