from datetime import UTC, datetime

import pytest

from app.services.gamification_rules import (
    BADGES,
    LEVELS,
    Stats,
    earned_badges,
    level_for,
    period_start,
)


def test_levels_progress_with_xp():
    assert level_for(0)["name"] == "Débutant"
    assert level_for(99)["name"] == "Débutant"
    assert level_for(100)["name"] == "Apprenti"
    assert level_for(100)["next_xp"] == 300
    top = level_for(10_000)
    assert top["name"] == LEVELS[-1][1] and top["next_xp"] is None


def test_levels_are_sorted():
    floors = [floor for floor, _ in LEVELS]
    assert floors == sorted(floors) and len(set(floors)) == len(floors)


def test_badges_by_thresholds():
    assert earned_badges(Stats()) == []
    assert earned_badges(Stats(lessons=1)) == ["premier_pas"]
    full = earned_badges(
        Stats(xp=1500, lessons=5, quizzes=10, perfect_quizzes=3, courses=1, active_days=7)
    )
    assert set(full) == {b.code for b in BADGES}


def test_period_start_week_is_monday_and_month_is_first():
    wednesday = datetime(2026, 12, 16, 15, 30, tzinfo=UTC)
    assert period_start("week", wednesday) == datetime(2026, 12, 14, tzinfo=UTC)
    assert period_start("month", wednesday) == datetime(2026, 12, 1, tzinfo=UTC)
    assert period_start("all", wednesday) is None


def test_unknown_period_is_rejected():
    with pytest.raises(ValueError):
        period_start("year")
