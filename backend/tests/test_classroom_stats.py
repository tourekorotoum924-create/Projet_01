"""Tableau de bord de classe : fonctions pures, sans base de données."""

from datetime import UTC, datetime, timedelta

from app.services.classroom_service import generate_code, normalize_code
from app.services.classroom_stats import build_class_dashboard, student_status

NOW = datetime(2026, 12, 20, 12, tzinfo=UTC)


def _student(uid, name):
    return {"user_id": uid, "username": name, "joined_at": NOW - timedelta(days=30)}


def test_code_is_readable_and_normalized():
    code = generate_code()
    assert len(code) == 6 and not set(code) & set("01OIL")
    assert normalize_code(" ab-c 12x ") == "ABC12X"


def test_status_rules():
    recent = NOW - timedelta(days=1)
    old = NOW - timedelta(days=10)
    assert (
        student_status(started=False, average_quiz_score=None, last_activity=None, current=NOW)
        == "not_started"
    )
    assert (
        student_status(started=True, average_quiz_score=40, last_activity=recent, current=NOW)
        == "struggling"
    )
    assert (
        student_status(started=True, average_quiz_score=80, last_activity=old, current=NOW)
        == "inactive"
    )
    assert (
        student_status(started=True, average_quiz_score=None, last_activity=recent, current=NOW)
        == "ok"
    )
    assert (
        student_status(started=True, average_quiz_score=50, last_activity=recent, current=NOW)
        == "ok"
    )


def test_dashboard_rows_summary_and_order():
    students = [
        _student("a", "awa"),
        _student("b", "bakary"),
        _student("c", "cheick"),
        _student("d", "djeneba"),
    ]
    enrollments = [
        {
            "user_id": "a",
            "course_id": "c1",
            "progress": 80,
            "completed": False,
            "enrollment_date": NOW - timedelta(days=20),
        },
        {
            "user_id": "b",
            "course_id": "c1",
            "progress": 30,
            "completed": False,
            "enrollment_date": NOW - timedelta(days=20),
        },
        {
            "user_id": "c",
            "course_id": "c1",
            "progress": 10,
            "completed": False,
            "enrollment_date": NOW - timedelta(days=20),
        },
    ]
    attempts = [
        {
            "user_id": "a",
            "percentage": 90.0,
            "passed": True,
            "submitted_at": NOW - timedelta(days=1),
        },
        {
            "user_id": "b",
            "percentage": 20.0,
            "passed": False,
            "submitted_at": NOW - timedelta(days=2),
        },
        {
            "user_id": "b",
            "percentage": 40.0,
            "passed": False,
            "submitted_at": NOW - timedelta(days=1),
        },
    ]
    board = build_class_dashboard(
        students=students,
        course_ids=["c1", "c2"],
        enrollments=enrollments,
        attempts=attempts,
        lesson_activity={},
        current=NOW,
    )
    order = [(r["username"], r["status"]) for r in board["students"]]
    # Les élèves à aider d'abord : en difficulté, puis inactif, puis pas commencé
    assert order == [
        ("bakary", "struggling"),
        ("cheick", "inactive"),
        ("djeneba", "not_started"),
        ("awa", "ok"),
    ]

    awa = board["students"][-1]
    assert (
        awa["average_progress"] == 80.0 and awa["quiz_attempts"] == 1 and awa["quizzes_passed"] == 1
    )
    assert [c["enrolled"] for c in awa["courses"]] == [
        True,
        False,
    ]  # inscrite au 1er cours seulement

    s = board["summary"]
    assert s["students"] == 4
    assert s["active_recently"] == 2  # awa et bakary ; cheick n'a rien fait depuis 20 jours
    assert s["struggling"] == 1 and s["inactive"] == 1 and s["not_started"] == 1
    assert s["average_progress"] == 40.0  # (80 + 30 + 10) / 3 élèves inscrits
    assert s["average_quiz_score"] == 50.0


def test_lesson_activity_counts_as_recent():
    board = build_class_dashboard(
        students=[_student("a", "awa")],
        course_ids=["c1"],
        enrollments=[
            {
                "user_id": "a",
                "course_id": "c1",
                "progress": 20,
                "enrollment_date": NOW - timedelta(days=40),
            }
        ],
        attempts=[],
        lesson_activity={"a": NOW - timedelta(hours=3)},
        current=NOW,
    )
    row = board["students"][0]
    assert row["status"] == "ok" and row["last_activity"] == NOW - timedelta(hours=3)


def test_empty_class():
    board = build_class_dashboard(
        students=[], course_ids=[], enrollments=[], attempts=[], lesson_activity={}, current=NOW
    )
    assert board["students"] == []
    assert board["summary"]["students"] == 0 and board["summary"]["average_progress"] is None
