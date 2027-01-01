"""Quiz : choix mélangés, correction après l'envoi, tentatives débloquées (MongoDB et Redis réels)."""

from tests.helpers import build_course, login_with_role, new_client


async def _setup(max_attempts: int = 2):
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    r = await teacher.put(f"/api/quizzes/{ids['quiz']}", json={"max_attempts": max_attempts})
    assert r.status_code == 200, r.text
    r = await teacher.post(
        "/api/questions/",
        json={
            "quiz_id": ids["quiz"],
            "question": "3 × 3 ?",
            "options": ["9", "6", "12", "33", "0", "1"],
            "correct_answer": "9",
            "explanation": "3 × 3 = 9",
            "order": 2,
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
    return await student.post(
        f"/api/attempts/{ids['quiz']}/submit",
        params={"enrollment_id": ids["enrollment"]},
        json={
            "answers": [
                {"question_id": ids["question"], "selected_answer": first},
                {"question_id": ids["question2"], "selected_answer": second},
            ]
        },
    )


async def test_student_options_are_shuffled_but_complete():
    _, student, ids = await _setup()
    orders = set()
    for _ in range(12):
        questions = (await student.get(f"/api/questions/quiz/{ids['quiz']}")).json()
        q = next(x for x in questions if x["id"] == ids["question2"])
        assert sorted(q["options"]) == sorted(["9", "6", "12", "33", "0", "1"])
        orders.add(tuple(q["options"]))
    # 720 ordres possibles : 12 tirages identiques n'arrivent pas par hasard
    assert len(orders) > 1


async def test_failed_attempt_shows_right_or_wrong_but_not_the_answer():
    _, student, ids = await _setup()
    r = await _answer(student, ids, "4", "6")
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["passed"] is True  # 1 sur 2 = 50 %, seuil 50 %
    r = await _answer(student, ids, "3", "6")
    body = r.json()
    assert body["passed"] is False
    assert body["attempts_used"] == 2 and body["attempts_allowed"] == 2
    by_id = {c["question_id"]: c for c in body["corrections"]}
    assert by_id[ids["question2"]]["is_correct"] is False
    assert by_id[ids["question2"]]["selected_answer"] == "6"
    # Quiz raté : ni la bonne réponse ni l'explication
    assert by_id[ids["question2"]]["correct_answer"] is None
    assert by_id[ids["question2"]]["explanation"] is None


async def test_passed_attempt_reveals_answers_and_explanations():
    _, student, ids = await _setup()
    body = (await _answer(student, ids, "4", "9")).json()
    assert body["passed"] is True
    by_id = {c["question_id"]: c for c in body["corrections"]}
    assert by_id[ids["question2"]]["correct_answer"] == "9"
    assert by_id[ids["question2"]]["explanation"] == "3 × 3 = 9"


async def test_practice_unlocks_one_more_attempt():
    _, student, ids = await _setup(max_attempts=1)
    assert (await _answer(student, ids, "3", "6")).json()["passed"] is False

    r = await _answer(student, ids, "4", "9")
    assert r.status_code == 409
    assert "À retravailler" in r.json()["detail"]

    chapter = (await student.get("/api/remediation/")).json()["chapters"][0]["chapter_id"]
    for qid, good in ((ids["question"], "4"), (ids["question2"], "9")):
        r = await student.post(
            f"/api/remediation/{chapter}/practice", json={"question_id": qid, "answer": good}
        )
        assert r.json()["correct"] is True

    # Entraînement terminé : une tentative de plus, une seule
    r = await _answer(student, ids, "3", "6")
    assert r.status_code == 200, r.text
    assert r.json()["attempts_allowed"] == 2
    # Nouvel échec : les questions ratées sont à refaire avant une autre tentative
    assert (await _answer(student, ids, "4", "9")).status_code == 409


async def test_teacher_gives_an_attempt_back():
    teacher, student, ids = await _setup(max_attempts=1)
    room = (
        await teacher.post("/api/classrooms/", json={"name": "TC1", "course_ids": [ids["course"]]})
    ).json()
    r = await student.post("/api/classrooms/join", json={"code": room["join_code"]})
    assert r.status_code == 200, r.text
    me = (await student.get("/api/auth/me")).json()
    user_id = me.get("id") or me["user"]["id"]

    assert (await _answer(student, ids, "3", "6")).json()["passed"] is False
    assert (await _answer(student, ids, "4", "9")).status_code == 409

    url = f"/api/classrooms/{room['id']}/students/{user_id}/quizzes/{ids['quiz']}/attempts"
    assert (await student.post(url)).status_code == 403  # un élève ne se rend rien
    r = await teacher.post(url)
    assert r.status_code == 200, r.text
    assert r.json()["extra_attempts"] == 1

    assert (await _answer(student, ids, "4", "9")).json()["passed"] is True


async def _status(student, ids) -> dict:
    r = await student.get(
        f"/api/attempts/{ids['quiz']}/status", params={"enrollment_id": ids["enrollment"]}
    )
    assert r.status_code == 200, r.text
    return r.json()


async def test_status_tells_the_page_what_to_show():
    _, student, ids = await _setup(max_attempts=1)
    st = await _status(student, ids)
    assert st["attempts_used"] == 0 and st["last_percentage"] is None and st["exhausted"] is False

    await _answer(student, ids, "3", "6")
    st = await _status(student, ids)
    # Plus de tentative : la page doit envoyer vers l'entraînement au lieu de laisser répondre
    assert st["exhausted"] is True and st["practice_ready"] is False
    assert st["last_percentage"] == 0.0 and st["passed"] is False

    chapter = (await student.get("/api/remediation/")).json()["chapters"][0]["chapter_id"]
    for qid, good in ((ids["question"], "4"), (ids["question2"], "9")):
        await student.post(
            f"/api/remediation/{chapter}/practice", json={"question_id": qid, "answer": good}
        )
    st = await _status(student, ids)
    assert st["exhausted"] is False and st["practice_ready"] is True
    # Lire l'état ne consomme pas le déblocage : il a lieu à la tentative suivante
    assert st["attempts_allowed"] == 1
    assert (await _answer(student, ids, "4", "9")).json()["passed"] is True
    st = await _status(student, ids)
    assert st["passed"] is True and st["best_percentage"] == 100.0


async def test_status_is_private():
    _, _, ids = await _setup()
    other = new_client()
    await login_with_role(other, "autre", "student")
    r = await other.get(
        f"/api/attempts/{ids['quiz']}/status", params={"enrollment_id": ids["enrollment"]}
    )
    assert r.status_code == 403


async def _unlock(student) -> tuple[int, str | None]:
    plan = (await student.get("/api/remediation/")).json()["chapters"][0]
    quiz = next(s for s in plan["steps"] if s["key"] == "quiz")["quizzes"][0]
    return quiz["attempts_left"], quiz["unlock"]


async def test_rework_page_says_how_to_get_another_attempt():
    """« À retravailler » ouvre le quiz dès que l'entraînement est fini, sans renvoyer vers l'enseignant."""
    _, student, ids = await _setup(max_attempts=2)
    await _answer(student, ids, "3", "6")
    assert await _unlock(student) == (1, None)
    await _answer(student, ids, "3", "6")
    assert await _unlock(student) == (0, "practice")

    chapter = (await student.get("/api/remediation/")).json()["chapters"][0]["chapter_id"]
    for qid, good, expected in (
        (ids["question"], "4", "practice"),  # il en reste une à refaire
        (ids["question2"], "9", "ready"),
    ):
        await student.post(
            f"/api/remediation/{chapter}/practice", json={"question_id": qid, "answer": good}
        )
        assert await _unlock(student) == (0, expected)

    # Tentative débloquée consommée sans note (temps écoulé) : l'entraînement n'en rendra pas d'autre
    r = await student.post(
        f"/api/attempts/{ids['quiz']}/start", params={"enrollment_id": ids["enrollment"]}
    )
    assert r.status_code in (200, 201), r.text
    assert await _unlock(student) == (0, "teacher")
