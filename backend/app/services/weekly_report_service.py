"""Envoi des rapports hebdomadaires : SMS aux parents qui ont accepté, e-mail aux enseignants.

Lancé chaque dimanche par `python -m scripts.send_weekly_reports` (tâche planifiée). Sans risque à relancer :
un destinataire déjà servi depuis moins de 6 jours est sauté.
"""

import logging
from datetime import datetime, timedelta

from app.core.config import settings
from app.core.database import (
    classroom_members_collection,
    classrooms_collection,
    enrollments_collection,
    lesson_progress_collection,
    modules_collection,
    parent_contacts_collection,
    quiz_attempts_collection,
    users_collection,
)
from app.services.classroom_service import classroom_dashboard
from app.services.common import now, oid, to_list
from app.services.email_service import send_email
from app.services.parent_service import public_link
from app.services.remediation_service import _load as load_remediation
from app.services.sms_service import send_sms
from app.services.studio_stats import mean
from app.services.weekly_reports import teacher_email, week_label, weekly_sms

logger = logging.getLogger(__name__)

RESEND_AFTER = timedelta(days=6)


async def student_week(user_id: str, since: datetime) -> dict:
    """Activité de l'élève depuis `since` : leçons terminées, quiz passés et réussis, progression, à revoir."""
    lessons = await lesson_progress_collection.count_documents(
        {"user_id": user_id, "completed_at": {"$gte": since}}
    )
    attempts = await to_list(
        quiz_attempts_collection.find(
            {"user_id": user_id, "status": "graded", "submitted_at": {"$gte": since}}, {"passed": 1}
        )
    )
    enrollments = await to_list(enrollments_collection.find({"user_id": user_id}, {"progress": 1}))
    missed = (await load_remediation(user_id))["missed"]
    titles = []
    if missed:
        modules = await to_list(
            modules_collection.find({"_id": {"$in": [oid(m) for m in missed]}}, {"title": 1})
        )
        titles = [m["title"] for m in modules]
    return {
        "lessons": lessons,
        "quizzes": len(attempts),
        "quizzes_passed": sum(1 for a in attempts if a.get("passed")),
        "progress": mean([float(e.get("progress", 0)) for e in enrollments]),
        "rework": titles,
        "enrolled": bool(enrollments),
    }


async def send_parent_reports(
    *, dry_run: bool = False, force: bool = False, limit: int = 1000
) -> dict:
    current = now()
    since = current - timedelta(days=7)
    query: dict = {"status": "active"}
    if not force:
        query["$or"] = [
            {"last_report_at": None},
            {"last_report_at": {"$lt": current - RESEND_AFTER}},
        ]
    contacts = await to_list(parent_contacts_collection.find(query))
    sent = skipped = failed = 0
    for contact in contacts:
        if sent >= limit:
            logger.warning(
                "Rapports parents : limite de %s SMS atteinte, reste pour la prochaine fois", limit
            )
            break
        user = await users_collection.find_one(
            {"_id": oid(contact["user_id"])}, {"username": 1, "first_name": 1}
        )
        stats = await student_week(contact["user_id"], since)
        if not user or not stats["enrolled"]:
            skipped += 1  # compte supprimé, ou aucun cours : rien à raconter
            continue
        message = weekly_sms(
            student=user.get("first_name") or user.get("username", ""),
            stats=stats,
            stop_link=public_link("s", contact["token"]),
        )
        if dry_run:
            print(f"[SMS {contact['phone']}] {message}")
            sent += 1
            continue
        if await send_sms(contact["phone"], message):
            await parent_contacts_collection.update_one(
                {"_id": contact["_id"]}, {"$set": {"last_report_at": current}}
            )
            sent += 1
        else:
            failed += 1
    return {"sent": sent, "skipped": skipped, "failed": failed}


async def send_teacher_reports(*, dry_run: bool = False, force: bool = False) -> dict:
    current = now()
    query: dict = {"archived": {"$ne": True}}
    if not force:
        query["$or"] = [
            {"last_report_at": {"$exists": False}},
            {"last_report_at": None},
            {"last_report_at": {"$lt": current - RESEND_AFTER}},
        ]
    sent = skipped = failed = 0
    for room in await to_list(classrooms_collection.find(query)):
        room_id = str(room["_id"])
        if not await classroom_members_collection.count_documents({"classroom_id": room_id}):
            skipped += 1  # classe vide : rien à résumer
            continue
        teacher = await users_collection.find_one(
            {"_id": oid(room["teacher_id"])}, {"username": 1, "email": 1, "role": 1, "roles": 1}
        )
        if not teacher or not teacher.get("email"):
            skipped += 1  # compte créé par téléphone, sans e-mail
            continue
        viewer = {
            "sub": room["teacher_id"],
            "role": teacher.get("role"),
            "roles": teacher.get("roles", []),
        }
        board = await classroom_dashboard(room_id, viewer)
        link = f"{settings.PUBLIC_URL.rstrip('/')}/enseigner/classes/{room_id}"
        subject, text, html = teacher_email(
            teacher=teacher.get("username", ""),
            classroom=room["name"],
            board=board,
            link=link,
            week=week_label(current - timedelta(days=7)),
        )
        if dry_run:
            print(f"[E-mail {teacher['email']}] {subject}\n{text}\n")
            sent += 1
            continue
        if await send_email(teacher["email"], subject, text, html):
            await classrooms_collection.update_one(
                {"_id": room["_id"]}, {"$set": {"last_report_at": current}}
            )
            sent += 1
        else:
            failed += 1
    return {"sent": sent, "skipped": skipped, "failed": failed}
