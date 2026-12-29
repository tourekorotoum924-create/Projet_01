"""Questions à réponse numérique : lecture sûre, création, correction au serveur."""

import pytest

from app.services.numeric_answer import UnreadableAnswer, read_number, same_number
from tests.helpers import build_course, login_with_role, new_client


@pytest.mark.parametrize(
    ("text", "value"),
    [
        ("18", 18),
        ("0,75", 0.75),
        ("1 000", 1000),
        ("2/3", 2 / 3),
        ("√2", 2**0.5),
        ("2√3", 2 * 3**0.5),
        ("ln 5", 1.6094379124341003),
        ("Ln(5)", 1.6094379124341003),
        ("5²", 25),
        ("(1+√5)/2", (1 + 5**0.5) / 2),
    ],
)
def test_student_writings_are_read(text, value):
    assert read_number(text) == pytest.approx(value)


@pytest.mark.parametrize(
    "text", ['__import__("os")', "().__class__", "x", "9**9**9", "a" * 70, "", "1/0"]
)
def test_anything_else_is_refused(text):
    with pytest.raises(UnreadableAnswer):
        read_number(text)


def test_comparison_rules():
    assert same_number("18", "18") and not same_number("18,001", "18")
    assert same_number("0,667", "2/3") and not same_number("0,6", "2/3")
    assert same_number("2√3", "sqrt(12)")
    assert not same_number("n'importe quoi", "2")


async def test_number_question_end_to_end():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)

    bad = await teacher.post(
        "/api/questions/",
        json={
            "quiz_id": ids["quiz"],
            "question": "PGCD ?",
            "kind": "number",
            "correct_answer": "dix-huit",
        },
    )
    assert bad.status_code == 422
    r = await teacher.post(
        "/api/questions/",
        json={
            "quiz_id": ids["quiz"],
            "question": "Que vaut 2 ÷ 3 ?",
            "kind": "number",
            "correct_answer": "2/3",
            "explanation": "2 ÷ 3 = 2/3 ≈ 0,667",
            "order": 2,
        },
    )
    assert r.status_code == 201, r.text
    qid = r.json()["question_id"]

    student = new_client()
    await login_with_role(student, "eleve", "student")
    enrollment = (
        await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    ).json()["id"]
    public = (await student.get(f"/api/questions/quiz/{ids['quiz']}")).json()
    q = next(x for x in public if x["id"] == qid)
    assert q["kind"] == "number" and q["options"] == []

    body = (
        await student.post(
            f"/api/attempts/{ids['quiz']}/submit",
            params={"enrollment_id": enrollment},
            json={
                "answers": [
                    {"question_id": ids["question"], "selected_answer": "4"},
                    {"question_id": qid, "selected_answer": "0,667"},
                ]
            },
        )
    ).json()
    assert body["score"] == body["max_score"]
    assert {c["question_id"]: c["is_correct"] for c in body["corrections"]}[qid] is True
