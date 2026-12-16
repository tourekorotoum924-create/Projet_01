from tests.helpers import build_course, login_with_role, new_client, submit


async def _learner(course_ids, name="eleve"):
    student = new_client()
    await login_with_role(student, name, "student")
    r = await student.post("/api/enrollments/", json={"course_id": course_ids["course"]})
    assert r.status_code == 201, r.text
    return student, r.json()["id"]


async def test_new_user_starts_at_zero():
    student = new_client()
    await login_with_role(student, "neuf", "student")
    me = (await student.get("/api/gamification/me")).json()
    assert me["xp"] == 0 and me["level"]["name"] == "Débutant" and me["rank"] is None
    assert all(b["earned"] is False for b in me["badges"])


async def test_requires_login():
    anonymous = new_client()
    assert (await anonymous.get("/api/gamification/me")).status_code == 401
    assert (await anonymous.get("/api/gamification/leaderboard")).status_code == 401


async def test_learning_earns_xp_once_and_badges():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    student, enrollment_id = await _learner(ids)

    # Leçon terminée : +10 (leçon) +100 (module : une seule leçon) ; plusieurs appels : pas de doublon
    for _ in range(3):
        assert (await student.post(f"/api/progress/lessons/{ids['lesson']}/complete")).status_code == 200
    me = (await student.get("/api/gamification/me")).json()
    assert me["xp"] == 110
    assert {b["code"] for b in me["badges"] if b["earned"]} == {"premier_pas"}

    # Quiz raté : rien ; réussi deux fois : +20 une seule fois ; le cours se termine
    assert (await submit(student, ids, enrollment_id, "3")).json()["passed"] is False
    assert (await student.get("/api/gamification/me")).json()["xp"] == 110
    assert (await submit(student, ids, enrollment_id, "4")).json()["passed"] is True
    me = (await student.get("/api/gamification/me")).json()
    assert me["xp"] == 130
    assert me["stats"]["courses"] == 1
    assert "maitre_algebre" in {b["code"] for b in me["badges"] if b["earned"]}
    assert me["level"]["name"] == "Apprenti" and me["rank"] == 1


async def test_client_cannot_award_points():
    student = new_client()
    await login_with_role(student, "malin", "student")
    for method, url in [("post", "/api/gamification/me"), ("put", "/api/gamification/me")]:
        assert (await getattr(student, method)(url, json={"xp": 9999})).status_code in (404, 405)
    assert (await student.get("/api/gamification/me")).json()["xp"] == 0


async def test_leaderboard_ranks_users_and_hides_emails():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)

    first, _ = await _learner(ids, "premier")
    await first.post(f"/api/progress/lessons/{ids['lesson']}/complete")

    second = new_client()
    await login_with_role(second, "second", "student")  # sans XP : absent du classement

    for period in ("week", "month", "all"):
        board = (await second.get(f"/api/gamification/leaderboard?period={period}")).json()
        assert [e["username"] for e in board["entries"]] == ["premier"]
        assert board["entries"][0]["rank"] == 1 and board["entries"][0]["xp"] == 110
        assert board["me"] is None
        assert "email" not in board["entries"][0]

    me_board = (await first.get("/api/gamification/leaderboard?period=all")).json()
    assert me_board["entries"][0]["is_me"] is True and me_board["me"]["rank"] == 1


async def test_leaderboard_rejects_unknown_period():
    student = new_client()
    await login_with_role(student, "xavier", "student")
    assert (await student.get("/api/gamification/leaderboard?period=year")).status_code == 422
