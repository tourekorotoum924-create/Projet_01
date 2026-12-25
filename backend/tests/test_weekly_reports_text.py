"""Textes des bilans hebdomadaires : fonctions pures."""

from datetime import date

from app.services.weekly_reports import (
    SMS_MAX,
    gsm_safe,
    invite_sms,
    teacher_email,
    week_label,
    weekly_sms,
)

GSM = set(
    "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§"
    "¿abcdefghijklmnopqrstuvwxyzäöñüà"
)
LINK = "https://siramath.ml/p/s/AbCdEfGhIjKlMnOp"


def test_gsm_safe_removes_costly_characters():
    assert (
        gsm_safe("leçon, révisé, arrêt, À revoir, l’élève")
        == "lecon, révisé, arret, A revoir, l'élève"
    )


def test_invite_fits_in_one_sms():
    text = invite_sms("Awa", "https://siramath.ml/p/o/AbCdEfGhIjKlMnOp")
    assert len(text) <= 160 and set(text) <= GSM
    assert text.endswith("/p/o/AbCdEfGhIjKlMnOp")


def test_weekly_sms_with_activity():
    stats = {
        "lessons": 4,
        "quizzes": 3,
        "quizzes_passed": 2,
        "progress": 61.6,
        "rework": ["Congruences"],
    }
    text = weekly_sms(student="Awa", stats=stats, stop_link=LINK)
    assert "4 lecon(s), 2 quiz réussi(s) sur 3." in text
    assert "Progression 62%." in text and "A revoir : Congruences" in text
    assert text.endswith(LINK) and set(text) <= GSM and len(text) <= 160


def test_weekly_sms_without_activity():
    stats = {"lessons": 0, "quizzes": 0, "quizzes_passed": 0, "progress": None, "rework": []}
    text = weekly_sms(student="Bakary", stats=stats, stop_link=LINK)
    assert "aucune activité cette semaine" in text and "Progression" not in text


def test_long_rework_list_is_cut_but_keeps_stop_link():
    stats = {
        "lessons": 1,
        "quizzes": 1,
        "quizzes_passed": 0,
        "progress": 10,
        "rework": [f"Chapitre très long numéro {i}" for i in range(40)],
    }
    text = weekly_sms(student="Issa", stats=stats, stop_link=LINK)
    assert len(text) <= SMS_MAX and text.endswith(LINK) and "..." in text


def test_teacher_email():
    board = {
        "summary": {
            "students": 3,
            "active_recently": 2,
            "average_quiz_score": 55.0,
            "to_rework": 1,
        },
        "students": [
            {"username": "bakary", "status": "struggling"},
            {"username": "cheick", "status": "inactive"},
            {"username": "awa", "status": "ok"},
        ],
        "chapters": [
            {"chapter_title": "Congruences", "success_rate": 40.0},
            {"chapter_title": "Divisibilité", "success_rate": 90.0},
        ],
    }
    subject, text, html = teacher_email(
        teacher="M. Traoré",
        classroom="Terminale C1",
        board=board,
        link="https://x/c",
        week=week_label(date(2026, 12, 14)),
    )
    assert subject == "Bilan de la semaine : Terminale C1"
    assert "semaine du 14/12" in text
    assert "bakary (en difficulté), cheick (inactif)" in text and "awa" not in text
    assert "Congruences (40.0 % de réussite)" in text and "Divisibilité" not in text
    assert "https://x/c" in text and "<a href" in html
