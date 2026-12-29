"""Tirage au hasard des questions : stable pendant la tentative, renouvelé à la suivante."""

from tests.helpers import build_course, login_with_role, new_client


async def _setup(per_attempt: int | None):
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    answers = {ids["question"]: "4"}
    for n in range(2, 11):
        r = await teacher.post(
            "/api/questions/",
            json={
                "quiz_id": ids["quiz"],
                "question": f"{n} + {n} ?",
                "kind": "number",
                "correct_answer": str(2 * n),
                "order": n,
            },
        )
        answers[r.json()["question_id"]] = str(2 * n)
    r = await teacher.put(
        f"/api/quizzes/{ids['quiz']}",
        json={"questions_per_attempt": per_attempt, "max_attempts": 5},
    )
    assert r.status_code == 200, r.text

    student = new_client()
    await login_with_role(student, "eleve", "student")
    ids["enrollment"] = (
        await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    ).json()["id"]
    return student, ids, answers


async def _drawn(student, ids) -> list[str]:
    return [q["id"] for q in (await student.get(f"/api/questions/quiz/{ids['quiz']}")).json()]


async def test_draw_is_stable_then_renewed():
    student, ids, answers = await _setup(per_attempt=4)

    first = await _drawn(student, ids)
    assert len(first) == 4
    assert await _drawn(student, ids) == first  # recharger la page ne change rien

    r = await student.post(
        f"/api/attempts/{ids['quiz']}/submit",
        params={"enrollment_id": ids["enrollment"]},
        json={"answers": [{"question_id": q, "selected_answer": answers[q]} for q in first]},
    )
    body = r.json()
    # Correction sur les 4 questions tirées, pas sur les 10 de la banque
    assert body["max_score"] == 4 and body["score"] == 4
    assert {c["question_id"] for c in body["corrections"]} == set(first)

    second = await _drawn(student, ids)
    assert len(second) == 4
    assert not set(second) & set(first)  # 6 questions neuves disponibles : aucune reprise


async def test_without_draw_every_question_is_asked():
    student, ids, _ = await _setup(per_attempt=None)
    assert len(await _drawn(student, ids)) == 10


async def test_answers_outside_the_draw_do_not_count():
    student, ids, answers = await _setup(per_attempt=3)
    drawn = await _drawn(student, ids)
    others = [q for q in answers if q not in drawn]
    body = (
        await student.post(
            f"/api/attempts/{ids['quiz']}/submit",
            params={"enrollment_id": ids["enrollment"]},
            json={"answers": [{"question_id": q, "selected_answer": answers[q]} for q in others]},
        )
    ).json()
    assert body["max_score"] == 3 and body["score"] == 0
