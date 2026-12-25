"""Remédiation : parcours d'un élève qui rate un quiz, avec MongoDB et Redis réels."""

from tests.helpers import build_course, login_with_role, new_client

LESSON = (
    "Méthode\n\nExercice 1\nTutoriel : congruence/periodicite\n—— SOLUTION ——\n…\n\n"
    "Exercice 2\nTutoriel : algebre/suites?ex=ex2\n—— SOLUTION ——\n…"
)


async def _setup():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    r = await teacher.put(f"/api/lessons/{ids['lesson']}", json={"content": LESSON})
    assert r.status_code == 200, r.text
    r = await teacher.post(
        "/api/questions/",
        json={
            "quiz_id": ids["quiz"],
            "question": "3 × 3 ?",
            "options": ["6", "9"],
            "correct_answer": "9",
            "explanation": "3 × 3 = 9",
        },
    )
    assert r.status_code == 201, r.text
    ids["question2"] = r.json()["question_id"]

    student = new_client()
    await login_with_role(student, "eleve", "student")
    r = await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    ids["enrollment"] = r.json()["id"]
    return teacher, student, ids


async def _answer(student, ids, first: str, second: str):
    r = await student.post(
        f"/api/attempts/{ids['quiz']}/submit",
        params={"enrollment_id": ids["enrollment"]},
        json={
            "answers": [
                {"question_id": ids["question"], "selected_answer": first},
                {"question_id": ids["question2"], "selected_answer": second},
            ]
        },
    )
    assert r.status_code == 200, r.text


async def test_nothing_to_rework_without_mistakes():
    _, student, ids = await _setup()
    assert (await student.get("/api/remediation/")).json() == {"chapters": [], "resolved": []}
    await _answer(student, ids, "4", "9")
    assert (await student.get("/api/remediation/")).json()["chapters"] == []


async def test_full_remediation_path():
    _, student, ids = await _setup()
    await _answer(student, ids, "4", "6")  # 2e question ratée

    overview = (await student.get("/api/remediation/")).json()
    [plan] = overview["chapters"]
    assert plan["chapter_title"] == "M1" and plan["missed_count"] == 1
    assert [s["key"] for s in plan["steps"]] == ["lesson", "tutorial", "practice", "quiz"]
    assert plan["next_step"] == "lesson"
    tutorial = next(s for s in plan["steps"] if s["key"] == "tutorial")
    assert tutorial["tutorials"] == ["congruence/periodicite", "algebre/suites"]
    quiz = next(s for s in plan["steps"] if s["key"] == "quiz")
    assert quiz["quizzes"][0]["attempts_left"] == 2

    chapter = plan["chapter_id"]
    detail = (await student.get(f"/api/remediation/{chapter}")).json()
    assert [q["id"] for q in detail["practice"]] == [ids["question2"]]
    assert "correct_answer" not in detail["practice"][0]  # la réponse n'est jamais envoyée

    # Étapes validées par l'élève
    assert (await student.post(f"/api/remediation/{chapter}/steps/lesson")).json()[
        "next_step"
    ] == "tutorial"
    assert (await student.post(f"/api/remediation/{chapter}/steps/tutorial")).json()[
        "next_step"
    ] == "practice"
    assert (await student.post(f"/api/remediation/{chapter}/steps/quiz")).status_code == 400

    # Entraînement : sans note, ne consomme pas de tentative
    body = {"question_id": ids["question2"], "answer": "6"}
    r = (await student.post(f"/api/remediation/{chapter}/practice", json=body)).json()
    # 1er essai raté : pas d'explication (elle donnerait la réponse)
    assert r["correct"] is False and r["explanation"] is None and r["practice_done"] is False
    r = (await student.post(f"/api/remediation/{chapter}/practice", json=body)).json()
    assert r["explanation"] == "3 × 3 = 9" and r["wrong_tries"] == 2
    body["answer"] = "9"
    r = (await student.post(f"/api/remediation/{chapter}/practice", json=body)).json()
    assert r["correct"] is True and r["practice_done"] is True
    detail = (await student.get(f"/api/remediation/{chapter}")).json()
    assert detail["next_step"] == "quiz" and detail["practice"][0]["solved"] is True
    quiz = next(s for s in detail["steps"] if s["key"] == "quiz")
    assert quiz["quizzes"][0]["attempts_left"] == 2

    # Nouvelle tentative réussie : le chapitre est consolidé
    await _answer(student, ids, "4", "9")
    overview = (await student.get("/api/remediation/")).json()
    assert overview["chapters"] == []
    assert [r["chapter_id"] for r in overview["resolved"]] == [chapter]
    assert (await student.get(f"/api/remediation/{chapter}")).status_code == 404


async def test_chapter_failed_again_restarts_the_path():
    _, student, ids = await _setup()
    await _answer(student, ids, "4", "6")
    chapter = (await student.get("/api/remediation/")).json()["chapters"][0]["chapter_id"]
    await student.post(f"/api/remediation/{chapter}/steps/lesson")
    await _answer(student, ids, "4", "9")
    assert (await student.get("/api/remediation/")).json()["chapters"] == []
    await _answer(student, ids, "3", "9")  # nouvelle erreur, sur une autre question
    plan = (await student.get("/api/remediation/")).json()["chapters"][0]
    assert plan["next_step"] == "lesson"  # le parcours repart de zéro
    assert (await student.get("/api/remediation/")).json()["resolved"] == []


async def test_practice_only_on_own_missed_questions():
    _, student, ids = await _setup()
    await _answer(student, ids, "4", "6")
    chapter = (await student.get("/api/remediation/")).json()["chapters"][0]["chapter_id"]
    # Question réussie : pas d'entraînement dessus (sinon on pourrait tester toutes les réponses)
    r = await student.post(
        f"/api/remediation/{chapter}/practice", json={"question_id": ids["question"], "answer": "4"}
    )
    assert r.status_code == 404

    other = new_client()
    await login_with_role(other, "autre", "student")
    assert (await other.get(f"/api/remediation/{chapter}")).status_code == 404
    r = await other.post(
        f"/api/remediation/{chapter}/practice",
        json={"question_id": ids["question2"], "answer": "9"},
    )
    assert r.status_code == 404
    assert (await new_client().get("/api/remediation/")).status_code == 401


async def test_teacher_sees_chapters_to_rework_in_class():
    teacher, student, ids = await _setup()
    room = (
        await teacher.post("/api/classrooms/", json={"name": "C1", "course_ids": [ids["course"]]})
    ).json()
    await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    await _answer(student, ids, "4", "6")
    board = (await teacher.get(f"/api/classrooms/{room['id']}/dashboard")).json()
    row = board["students"][0]
    assert row["rework_chapters"] == [
        {"chapter_id": row["rework_chapters"][0]["chapter_id"], "chapter_title": "M1"}
    ]
    assert board["summary"]["to_rework"] == 1
