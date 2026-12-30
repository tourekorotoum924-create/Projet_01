"""Statistiques question par question d'un quiz, pour le formateur."""

from app.services.studio_stats import quiz_question_stats
from tests.helpers import build_course, login_with_role, new_client


def test_pure_stats_group_equal_values_and_blanks():
    questions = [{"_id": "q1", "kind": "number"}, {"_id": "q2", "kind": "choice"}]
    attempts = [
        {
            "user_id": "a",
            "answers": [
                {"question_id": "q1", "selected_answer": "4/6", "is_correct": False},
                {"question_id": "q2", "selected_answer": "B", "is_correct": True},
            ],
        },
        {
            "user_id": "b",
            "answers": [
                {"question_id": "q1", "selected_answer": "0,6667", "is_correct": False},
                {"question_id": "q2", "selected_answer": None, "is_correct": False},
            ],
        },
        {
            "user_id": "a",
            "answers": [
                {"question_id": "q1", "selected_answer": "4/6", "is_correct": False},
                {"question_id": "q1", "selected_answer": "3", "is_correct": False},
                {"question_id": "inconnue", "selected_answer": "x", "is_correct": False},
            ],
        },
    ]
    stats = quiz_question_stats(attempts, questions)
    assert stats["attempts"] == 3 and stats["students"] == 2
    q1, q2 = stats["questions"]
    # 4/6 et 0,6667 valent le même nombre : 3 fois la même erreur, écrite surtout « 4/6 »
    assert q1["answered"] == 4 and q1["success_rate"] == 0.0
    assert q1["top_wrong_answer"] == "4/6" and q1["top_wrong_count"] == 3
    assert q2["answered"] == 2 and q2["success_rate"] == 50.0
    assert q2["unanswered"] == 1 and q2["top_wrong_answer"] is None
    assert q1["reliable"] is False


def test_question_never_answered_has_no_rate():
    stats = quiz_question_stats([], [{"_id": "q1"}])
    assert stats["questions"][0]["success_rate"] is None
    assert stats["questions"][0]["answered"] == 0


async def test_route_counts_student_answers_and_is_private():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)

    student = new_client()
    await login_with_role(student, "eleve", "student")
    enrollment = (
        await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    ).json()["id"]
    r = await student.post(
        f"/api/attempts/{ids['quiz']}/submit",
        params={"enrollment_id": enrollment},
        json={"answers": [{"question_id": ids["question"], "selected_answer": "3"}]},
    )
    assert r.status_code == 200, r.text

    r = await teacher.get(f"/api/studio/quizzes/{ids['quiz']}/question-stats")
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["attempts"] == 1 and body["students"] == 1
    (row,) = body["questions"]
    assert row["question_id"] == ids["question"]
    assert row["success_rate"] == 0.0 and row["top_wrong_answer"] == "3"

    # Ni un autre formateur ni l'élève ne voient ces chiffres
    other = new_client()
    await login_with_role(other, "autre", "instructor")
    assert (await other.get(f"/api/studio/quizzes/{ids['quiz']}/question-stats")).status_code == 403
    assert (
        await student.get(f"/api/studio/quizzes/{ids['quiz']}/question-stats")
    ).status_code == 403


async def test_deactivated_question_leaves_the_draw():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    extra = await teacher.post(
        "/api/questions/",
        json={
            "quiz_id": ids["quiz"],
            "question": "3 + 3 ?",
            "kind": "number",
            "correct_answer": "6",
            "order": 2,
        },
    )
    extra_id = extra.json()["question_id"]
    r = await teacher.put(f"/api/questions/{extra_id}", json={"active": False})
    assert r.status_code == 200, r.text

    student = new_client()
    await login_with_role(student, "eleve", "student")
    await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    shown = [q["id"] for q in (await student.get(f"/api/questions/quiz/{ids['quiz']}")).json()]
    assert shown == [ids["question"]]
