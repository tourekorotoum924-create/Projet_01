from datetime import UTC, datetime, timedelta

from app.services.grading import compute_grade, course_is_complete, deadline_for, is_late

QUESTIONS = [
    {"_id": "q1", "correct_answer": "4", "points": 1},
    {"_id": "q2", "correct_answer": "Paris", "points": 3},
]


def test_all_correct():
    grade = compute_grade(QUESTIONS, {"q1": "4", "q2": "Paris"}, passing_score=70)
    assert grade["score"] == 4
    assert grade["max_score"] == 4
    assert grade["percentage"] == 100.0
    assert grade["passed"] is True


def test_points_are_weighted():
    grade = compute_grade(QUESTIONS, {"q1": "4", "q2": "Lyon"}, passing_score=70)
    assert grade["percentage"] == 25.0
    assert grade["passed"] is False


def test_missing_answer_counts_as_wrong():
    grade = compute_grade(QUESTIONS, {"q1": "4"}, passing_score=20)
    assert grade["percentage"] == 25.0
    assert grade["passed"] is True
    assert grade["answers"][1]["selected_answer"] is None


def test_unknown_question_ids_are_ignored():
    grade = compute_grade(QUESTIONS, {"q1": "4", "zzz": "4"}, passing_score=0)
    assert grade["score"] == 1


def test_passing_threshold_is_inclusive():
    grade = compute_grade(QUESTIONS, {"q1": "4", "q2": "Paris"}, passing_score=100)
    assert grade["passed"] is True


def test_no_questions_never_passes():
    assert compute_grade([], {}, passing_score=0)["passed"] is False


def test_course_completion_needs_lessons_and_quizzes():
    assert course_is_complete(100, [True, True]) is True
    assert course_is_complete(100, []) is True  # cours sans quiz
    assert course_is_complete(100, [True, False]) is False
    assert course_is_complete(80, [True]) is False


T0 = datetime(2026, 12, 8, 10, 0, tzinfo=UTC)


def test_deadline_is_start_plus_time_limit():
    assert deadline_for(T0, 15) == T0 + timedelta(minutes=15)


def test_no_time_limit_means_no_deadline():
    assert deadline_for(T0, None) is None
    assert deadline_for(T0, 0) is None


def test_is_late_respects_the_grace_period():
    deadline = T0 + timedelta(minutes=10)
    assert is_late(deadline - timedelta(seconds=1), deadline, 15) is False
    assert is_late(deadline + timedelta(seconds=10), deadline, 15) is False  # dans la marge réseau
    assert is_late(deadline + timedelta(seconds=16), deadline, 15) is True


def test_is_late_is_never_true_without_deadline():
    assert is_late(T0 + timedelta(days=30), None, 15) is False
