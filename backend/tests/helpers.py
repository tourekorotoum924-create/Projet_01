from httpx import ASGITransport, AsyncClient

from app.core.database import users_collection
from app.main import app

VALID_USER = {
    "username": "alice",
    "email": "alice@example.com",
    "password": "Str0ng!Pass",
}


async def register_and_login(client: AsyncClient, user: dict | None = None) -> dict:
    user = user or VALID_USER
    r = await client.post("/api/auth/register", json=user)
    assert r.status_code == 201, r.text
    r = await client.post(
        "/api/auth/login", json={"email": user["email"], "password": user["password"]}
    )
    assert r.status_code == 200, r.text
    return r.json()["user"]


async def make_admin(email: str) -> None:
    await users_collection.update_one(
        {"email": email}, {"$set": {"role": "admin", "roles": ["admin"]}}
    )


PASSWORD = "Str0ng!Pass"


def new_client() -> AsyncClient:
    return AsyncClient(transport=ASGITransport(app=app), base_url="http://test")


async def login_with_role(c: AsyncClient, name: str, role: str) -> None:
    user = {"username": name, "email": f"{name}@example.com", "password": PASSWORD}
    assert (await c.post("/api/auth/register", json=user)).status_code == 201
    # Le rôle est choisi par l'administration, jamais à l'inscription
    await users_collection.update_one({"email": user["email"]}, {"$set": {"role": role, "roles": [role]}})
    r = await c.post("/api/auth/login", json={"email": user["email"], "password": PASSWORD})
    assert r.status_code == 200, r.text


async def build_course(teacher: AsyncClient, price: float = 0, time_limit: int | None = None) -> dict:
    r = await teacher.post(
        "/api/courses/",
        json={"title": "Algèbre", "description": "Bases", "category": "maths", "price": price},
    )
    assert r.status_code == 201, r.text
    course = r.json()
    assert course["active"] is False  # brouillon

    assert (await teacher.patch(f"/api/courses/{course['id']}/activate")).status_code == 200

    r = await teacher.post(
        "/api/modules/",
        json={"title": "M1", "description": "d", "course_id": course["id"], "order": 1},
    )
    assert r.status_code == 201, r.text
    module = r.json()

    r = await teacher.post(
        "/api/lessons/",
        json={"module_id": module["id"], "title": "L1", "content": "Texte", "duration": 5},
    )
    assert r.status_code == 201, r.text
    lesson = r.json()

    r = await teacher.post(
        "/api/quizzes/",
        json={
            "lesson_id": lesson["id"],
            "title": "Q1",
            "description": "d",
            "passing_score": 50,
            "time_limit": time_limit,
        },
    )
    assert r.status_code == 201, r.text
    quiz_id = r.json()["quiz_id"]

    r = await teacher.post(
        "/api/questions/",
        json={"quiz_id": quiz_id, "question": "2 + 2 ?", "options": ["3", "4"], "correct_answer": "4"},
    )
    assert r.status_code == 201, r.text

    return {"course": course["id"], "lesson": lesson["id"], "quiz": quiz_id, "question": r.json()["question_id"]}


async def submit(student: AsyncClient, ids: dict, enrollment_id: str, answer: str):
    return await student.post(
        f"/api/attempts/{ids['quiz']}/submit",
        params={"enrollment_id": enrollment_id},
        json={"answers": [{"question_id": ids["question"], "selected_answer": answer}]},
    )
