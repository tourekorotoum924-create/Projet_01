"""
Classes : un enseignant regroupe ses élèves, leur affecte des cours et suit leur progression.

Un élève rejoint une classe avec le code que lui donne l'enseignant. Appartenir à une classe
ne donne aucun accès gratuit : l'élève s'inscrit aux cours comme d'habitude (paiement compris).
"""

import re
import secrets

from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.core.database import (
    classroom_members_collection,
    classrooms_collection,
    courses_collection,
    enrollments_collection,
    lesson_progress_collection,
    quiz_attempts_collection,
    users_collection,
)
from app.schemas.classroom import ClassroomCreate, ClassroomUpdate
from app.services.access_service import can_manage_course, course_id_for_quiz, is_admin
from app.services.classroom_stats import build_class_dashboard
from app.services.common import not_found, now, oid, to_list
from app.services.guided_progress_service import summaries as guided_summaries
from app.services.quiz_grading_service import allowed_attempts
from app.services.studio_service import _course_tree
from app.services.studio_stats import aggregate_course_stats

# Sans 0/O ni 1/I/L : le code se dicte et se recopie au tableau sans confusion
CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
CODE_LENGTH = 6
MAX_STUDENTS = 200


def generate_code() -> str:
    return "".join(secrets.choice(CODE_ALPHABET) for _ in range(CODE_LENGTH))


def normalize_code(raw: str) -> str:
    """« abc-12 3 » -> « ABC123 »."""
    return re.sub(r"[\s-]", "", raw).upper()


def _forbidden() -> HTTPException:
    return HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")


def _owns(classroom: dict, viewer: dict) -> bool:
    return is_admin(viewer) or str(classroom.get("teacher_id")) == str(viewer["sub"])


async def _get_owned(classroom_id: str, viewer: dict) -> dict:
    classroom = await classrooms_collection.find_one({"_id": oid(classroom_id, "classroom id")})
    if not classroom:
        raise not_found("Classroom")
    if not _owns(classroom, viewer):
        raise _forbidden()
    return classroom


async def _checked_course_ids(course_ids: list[str], viewer: dict) -> list[str]:
    """Garde l'ordre, retire les doublons ; chaque cours doit exister, ne pas être archivé,
    et être soit un cours du formateur, soit un cours publié du catalogue."""
    unique = list(dict.fromkeys(course_ids))
    if not unique:
        return []
    found = await to_list(
        courses_collection.find({"_id": {"$in": [oid(c, "course id") for c in unique]}})
    )
    by_id = {str(c["_id"]): c for c in found}
    for cid in unique:
        course = by_id.get(cid)
        if not course or course.get("archived"):
            raise not_found("Course")
        if not (can_manage_course(course, viewer) or course.get("active")):
            raise _forbidden()
    return unique


async def _course_titles(course_ids: list[str]) -> dict[str, dict]:
    if not course_ids:
        return {}
    courses = await to_list(
        courses_collection.find(
            {"_id": {"$in": [oid(c) for c in course_ids]}}, {"title": 1, "active": 1, "price": 1}
        )
    )
    return {str(c["_id"]): c for c in courses}


def _courses_out(course_ids: list[str], titles: dict[str, dict]) -> list[dict]:
    return [
        {
            "id": cid,
            "title": titles[cid]["title"],
            "active": bool(titles[cid].get("active")),
            "price": titles[cid].get("price", 0),
        }
        for cid in course_ids
        if cid in titles  # un cours supprimé disparaît de la classe
    ]


async def _serialize(classroom: dict, *, with_code: bool = True) -> dict:
    cid = str(classroom["_id"])
    titles = await _course_titles(classroom.get("course_ids", []))
    out = {
        "id": cid,
        "name": classroom["name"],
        "description": classroom.get("description", ""),
        "teacher_id": classroom["teacher_id"],
        "archived": bool(classroom.get("archived")),
        "courses": _courses_out(classroom.get("course_ids", []), titles),
        "student_count": await classroom_members_collection.count_documents({"classroom_id": cid}),
        "created_at": classroom["created_at"],
    }
    if with_code:  # le code n'est montré qu'à l'enseignant
        out["join_code"] = classroom["join_code"]
    return out


# --- Enseignant -------------------------------------------------------------------------------


async def create_classroom(data: ClassroomCreate, viewer: dict) -> dict:
    course_ids = await _checked_course_ids(data.course_ids, viewer)
    current = now()
    me = await users_collection.find_one(
        {"_id": oid(viewer["sub"])}, {"organization_id": 1, "org_role": 1}
    )
    doc = {
        "name": data.name,
        "description": data.description,
        "teacher_id": str(viewer["sub"]),
        "course_ids": course_ids,
        "archived": False,
        "created_at": current,
        "updated_at": current,
    }
    # Classe d'une école : visible par la direction
    if me and me.get("org_role") in ("director", "teacher") and me.get("organization_id"):
        doc["organization_id"] = me["organization_id"]
    for _ in range(5):  # collision de code : très improbable, on retente
        doc["join_code"] = generate_code()
        try:
            result = await classrooms_collection.insert_one(doc)
            break
        except DuplicateKeyError:
            doc.pop("_id", None)
    else:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Réessayez")
    doc["_id"] = result.inserted_id
    return await _serialize(doc)


async def list_classrooms(viewer: dict) -> list[dict]:
    query = {} if is_admin(viewer) else {"teacher_id": str(viewer["sub"])}
    classrooms = await to_list(classrooms_collection.find(query).sort("created_at", -1))
    return [await _serialize(c) for c in classrooms]


async def get_classroom(classroom_id: str, viewer: dict) -> dict:
    classroom = await _get_owned(classroom_id, viewer)
    out = await _serialize(classroom)
    members = await to_list(
        classroom_members_collection.find({"classroom_id": classroom_id}).sort("joined_at", 1)
    )
    names = await _usernames([m["user_id"] for m in members])
    out["students"] = [
        {
            "user_id": m["user_id"],
            "username": names.get(m["user_id"], ""),
            "joined_at": m["joined_at"],
        }
        for m in members
    ]
    return out


async def update_classroom(classroom_id: str, data: ClassroomUpdate, viewer: dict) -> dict:
    classroom = await _get_owned(classroom_id, viewer)
    changes = data.model_dump(exclude_unset=True, exclude_none=True)
    if "course_ids" in changes:
        changes["course_ids"] = await _checked_course_ids(changes["course_ids"], viewer)
    if changes:
        changes["updated_at"] = now()
        await classrooms_collection.update_one({"_id": classroom["_id"]}, {"$set": changes})
        classroom.update(changes)
    return await _serialize(classroom)


async def regenerate_code(classroom_id: str, viewer: dict) -> dict:
    """Nouveau code : l'ancien ne marche plus (code diffusé trop largement, par exemple)."""
    classroom = await _get_owned(classroom_id, viewer)
    for _ in range(5):
        code = generate_code()
        try:
            await classrooms_collection.update_one(
                {"_id": classroom["_id"]}, {"$set": {"join_code": code, "updated_at": now()}}
            )
            break
        except DuplicateKeyError:
            continue
    else:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Réessayez")
    classroom["join_code"] = code
    return await _serialize(classroom)


async def delete_classroom(classroom_id: str, viewer: dict) -> None:
    """Supprime la classe et ses adhésions ; les inscriptions et résultats des élèves restent."""
    classroom = await _get_owned(classroom_id, viewer)
    await classroom_members_collection.delete_many({"classroom_id": classroom_id})
    await classrooms_collection.delete_one({"_id": classroom["_id"]})


async def remove_student(classroom_id: str, user_id: str, viewer: dict) -> None:
    await _get_owned(classroom_id, viewer)
    result = await classroom_members_collection.delete_one(
        {"classroom_id": classroom_id, "user_id": user_id}
    )
    if result.deleted_count == 0:
        raise not_found("Student")


async def grant_attempt(classroom_id: str, user_id: str, quiz_id: str, viewer: dict) -> dict:
    """L'enseignant rend une tentative à un élève de sa classe (par exemple après trois échecs)."""
    classroom = await _get_owned(classroom_id, viewer)
    member = await classroom_members_collection.find_one(
        {"classroom_id": classroom_id, "user_id": user_id}
    )
    if not member:
        raise not_found("Student")
    course_id = await course_id_for_quiz(quiz_id)
    if course_id not in classroom.get("course_ids", []):
        raise _forbidden()
    enrollment = await enrollments_collection.find_one({"user_id": user_id, "course_id": course_id})
    if not enrollment:
        raise not_found("Enrollment")
    await enrollments_collection.update_one(
        {"_id": enrollment["_id"]}, {"$inc": {f"extra_attempts.{quiz_id}": 1}}
    )
    extra = (enrollment.get("extra_attempts") or {}).get(quiz_id, 0) + 1
    return {"quiz_id": quiz_id, "user_id": user_id, "extra_attempts": extra}


# --- Élève ------------------------------------------------------------------------------------


async def join_classroom(raw_code: str, viewer: dict) -> dict:
    code = normalize_code(raw_code)
    classroom = await classrooms_collection.find_one({"join_code": code})
    if not classroom or classroom.get("archived"):
        # Même réponse pour un code inconnu ou une classe fermée : rien à deviner
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Code de classe invalide")
    user_id = str(viewer["sub"])
    if classroom["teacher_id"] == user_id:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Vous êtes l'enseignant de cette classe"
        )
    classroom_id = str(classroom["_id"])
    if (
        await classroom_members_collection.count_documents({"classroom_id": classroom_id})
        >= MAX_STUDENTS
    ):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Cette classe est complète"
        )
    try:
        await classroom_members_collection.insert_one(
            {"classroom_id": classroom_id, "user_id": user_id, "joined_at": now()}
        )
    except DuplicateKeyError:
        pass  # déjà membre : rejoindre deux fois n'est pas une erreur
    return await _student_view(classroom, user_id)


async def leave_classroom(classroom_id: str, viewer: dict) -> None:
    result = await classroom_members_collection.delete_one(
        {"classroom_id": classroom_id, "user_id": str(viewer["sub"])}
    )
    if result.deleted_count == 0:
        raise not_found("Classroom")


async def my_classrooms(viewer: dict) -> list[dict]:
    user_id = str(viewer["sub"])
    members = await to_list(classroom_members_collection.find({"user_id": user_id}))
    if not members:
        return []
    classrooms = await to_list(
        classrooms_collection.find({"_id": {"$in": [oid(m["classroom_id"]) for m in members]}})
    )
    return [await _student_view(c, user_id) for c in classrooms]


async def _student_view(classroom: dict, user_id: str) -> dict:
    """Ce que voit l'élève : nom, enseignant, cours publiés et sa propre progression (pas le code)."""
    out = await _serialize(classroom, with_code=False)
    out["courses"] = [c for c in out["courses"] if c["active"]]
    teacher = await users_collection.find_one(
        {"_id": oid(classroom["teacher_id"])}, {"username": 1}
    )
    out["teacher_name"] = teacher.get("username", "") if teacher else ""
    enrollments = await to_list(
        enrollments_collection.find(
            {"user_id": user_id, "course_id": {"$in": [c["id"] for c in out["courses"]]}}
        )
    )
    mine = {e["course_id"]: e for e in enrollments}
    for course in out["courses"]:
        e = mine.get(course["id"])
        course["enrolled"] = e is not None
        course["progress"] = e.get("progress", 0) if e else 0
    out.pop("student_count", None)
    return out


# --- Tableau de bord --------------------------------------------------------------------------


async def _usernames(user_ids: list[str]) -> dict[str, str]:
    if not user_ids:
        return {}
    users = await to_list(
        users_collection.find({"_id": {"$in": [oid(u) for u in user_ids]}}, {"username": 1})
    )
    return {str(u["_id"]): u.get("username", "") for u in users}


async def classroom_dashboard(classroom_id: str, viewer: dict) -> dict:
    classroom = await _get_owned(classroom_id, viewer)
    titles = await _course_titles(classroom.get("course_ids", []))
    course_ids = [c for c in classroom.get("course_ids", []) if c in titles]

    members = await to_list(classroom_members_collection.find({"classroom_id": classroom_id}))
    user_ids = [m["user_id"] for m in members]
    names = await _usernames(user_ids)
    students = [
        {
            "user_id": m["user_id"],
            "username": names.get(m["user_id"], ""),
            "joined_at": m["joined_at"],
        }
        for m in members
    ]

    # Contenu des cours : pour relier chaque réponse à son chapitre
    question_meta: dict[str, dict] = {}
    quiz_ids: list[str] = []
    quiz_docs: dict[str, dict] = {}
    quiz_course: dict[str, str] = {}
    module_titles: dict[str, str] = {}
    lesson_titles: dict[str, str] = {}
    module_course: dict[str, str] = {}
    for course_id in course_ids:
        tree = await _course_tree(course_id)
        quiz_ids += [str(q["_id"]) for q in tree["quizzes"]]
        for q in tree["quizzes"]:
            quiz_docs[str(q["_id"])] = q
            quiz_course[str(q["_id"])] = course_id
        lesson_by_id = {str(le["_id"]): le for le in tree["lessons"]}
        quiz_lesson = {str(q["_id"]): q["lesson_id"] for q in tree["quizzes"]}
        for m in tree["modules"]:
            module_titles[str(m["_id"])] = m["title"]
            module_course[str(m["_id"])] = course_id
        for le in tree["lessons"]:
            lesson_titles[str(le["_id"])] = le["title"]
        for q in tree["questions"]:
            lesson_id = quiz_lesson.get(q["quiz_id"])
            lesson = lesson_by_id.get(lesson_id or "")
            if lesson:
                question_meta[str(q["_id"])] = {
                    "chapter_id": lesson["module_id"],
                    "lesson_id": lesson_id,
                    "text": q["question"],
                }

    enrollments, attempts, activity = [], [], {}
    if user_ids and course_ids:
        enrollments = await to_list(
            enrollments_collection.find(
                {"user_id": {"$in": user_ids}, "course_id": {"$in": course_ids}}
            )
        )
        attempts = await to_list(
            quiz_attempts_collection.find(
                {"user_id": {"$in": user_ids}, "quiz_id": {"$in": quiz_ids}, "status": "graded"}
            )
        )
        rows = await to_list(
            await lesson_progress_collection.aggregate(
                [
                    {"$match": {"user_id": {"$in": user_ids}, "course_id": {"$in": course_ids}}},
                    {"$group": {"_id": "$user_id", "last": {"$max": "$completed_at"}}},
                ]
            )
        )
        activity = {r["_id"]: r["last"] for r in rows if r.get("last")}

    board = build_class_dashboard(
        students=students,
        course_ids=course_ids,
        enrollments=enrollments,
        attempts=attempts,
        lesson_activity=activity,
        current=now(),
        question_chapter={qid: meta["chapter_id"] for qid, meta in question_meta.items()},
    )
    # Chapitres à retravailler : identifiants -> titres, pour l'affichage
    for row in board["students"]:
        row["rework_chapters"] = [
            {"chapter_id": ch, "chapter_title": module_titles.get(ch, "")}
            for ch in row["rework_chapters"]
        ]

    # Quiz bloqués : toutes les tentatives utilisées sans réussite (l'enseignant peut en rendre une)
    used: dict[tuple[str, str], int] = {}
    passed: set[tuple[str, str]] = set()
    if user_ids and quiz_ids:
        for a in await to_list(
            quiz_attempts_collection.find(
                {"user_id": {"$in": user_ids}, "quiz_id": {"$in": quiz_ids}},
                {"user_id": 1, "quiz_id": 1, "passed": 1},
            )
        ):
            key = (str(a["user_id"]), a["quiz_id"])
            used[key] = used.get(key, 0) + 1
            if a.get("passed"):
                passed.add(key)
    enrollment_of = {(str(e["user_id"]), e["course_id"]): e for e in enrollments}
    guided = await guided_summaries([str(row["user_id"]) for row in board["students"]])
    for row in board["students"]:
        uid = str(row["user_id"])
        row["guided"] = guided.get(uid)
        row["blocked_quizzes"] = [
            {"quiz_id": qid, "title": quiz["title"], "attempts_used": used[(uid, qid)]}
            for qid, quiz in quiz_docs.items()
            if (uid, qid) in used
            and (uid, qid) not in passed
            and used[(uid, qid)]
            >= allowed_attempts(quiz, enrollment_of.get((uid, quiz_course[qid]), {}))
        ]

    stats = aggregate_course_stats(attempts, question_meta)
    chapters = [
        {
            **row,
            "chapter_title": module_titles.get(row["chapter_id"], ""),
            "course_id": module_course.get(row["chapter_id"], ""),
        }
        for row in stats["chapters"]
    ]
    hardest = [
        {
            **row,
            "chapter_title": module_titles.get(row["chapter_id"], ""),
            "lesson_title": lesson_titles.get(row["lesson_id"], ""),
            "course_id": module_course.get(row["chapter_id"], ""),
        }
        for row in stats["questions"][:10]
    ]

    return {
        "id": classroom_id,
        "name": classroom["name"],
        "courses": _courses_out(course_ids, titles),
        **board,
        "chapters": chapters,
        "hardest_questions": hardest,
    }
