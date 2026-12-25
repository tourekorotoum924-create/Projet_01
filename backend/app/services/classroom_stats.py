"""Tableau de bord d'une classe : agrégations pures, testables sans base de données."""

from datetime import datetime, timedelta

from app.services.remediation import missed_by_chapter
from app.services.studio_stats import mean

INACTIVE_DAYS = 7  # sans activité depuis plus longtemps : l'élève décroche
STRUGGLING_SCORE = 50  # moyenne aux quiz en dessous de ce seuil (%) : l'élève est en difficulté

# Ordre d'affichage : ceux qui ont besoin de l'enseignant d'abord
STATUS_ORDER = {"struggling": 0, "inactive": 1, "not_started": 2, "ok": 3}


def _latest(*dates: datetime | None) -> datetime | None:
    present = [d for d in dates if d is not None]
    return max(present) if present else None


def student_status(
    *,
    started: bool,
    average_quiz_score: float | None,
    last_activity: datetime | None,
    current: datetime,
) -> str:
    """not_started : aucun cours de la classe commencé ; struggling : moyenne aux quiz trop basse ;
    inactive : rien fait depuis INACTIVE_DAYS jours ; ok sinon."""
    if not started:
        return "not_started"
    if average_quiz_score is not None and average_quiz_score < STRUGGLING_SCORE:
        return "struggling"
    if last_activity is None or current - last_activity > timedelta(days=INACTIVE_DAYS):
        return "inactive"
    return "ok"


def build_class_dashboard(
    *,
    students: list[dict],
    course_ids: list[str],
    enrollments: list[dict],
    attempts: list[dict],
    lesson_activity: dict[str, datetime],
    current: datetime,
    question_chapter: dict[str, str] | None = None,
) -> dict:
    """
    students : [{user_id, username, joined_at}] (membres de la classe).
    course_ids : cours affectés à la classe.
    enrollments : inscriptions de ces élèves à ces cours (user_id, course_id, progress, completed, final_score,
      enrollment_date).
    attempts : tentatives CORRIGÉES de ces élèves aux quiz de ces cours (user_id, percentage, passed, submitted_at).
    lesson_activity : user_id -> date de la dernière leçon terminée dans ces cours.
    question_chapter : question -> chapitre, pour lister les chapitres que chaque élève doit retravailler.
    Retourne {summary, students} ; les élèves à aider sont en tête.
    """
    by_user_enrollments: dict[str, dict[str, dict]] = {}
    for e in enrollments:
        by_user_enrollments.setdefault(str(e["user_id"]), {})[str(e["course_id"])] = e
    by_user_attempts: dict[str, list[dict]] = {}
    for a in attempts:
        by_user_attempts.setdefault(str(a["user_id"]), []).append(a)

    rows = []
    for student in students:
        uid = str(student["user_id"])
        mine = by_user_enrollments.get(uid, {})
        tries = by_user_attempts.get(uid, [])

        courses = []
        for cid in course_ids:
            e = mine.get(cid)
            courses.append(
                {
                    "course_id": cid,
                    "enrolled": e is not None,
                    "progress": int(e.get("progress", 0)) if e else 0,
                    "completed": bool(e.get("completed")) if e else False,
                    "final_score": e.get("final_score") if e else None,
                }
            )

        enrolled = [c for c in courses if c["enrolled"]]
        average_progress = mean([float(c["progress"]) for c in enrolled])
        average_quiz_score = mean([float(a["percentage"]) for a in tries])
        last_activity = _latest(
            lesson_activity.get(uid),
            *(a.get("submitted_at") for a in tries),
            *(e.get("enrollment_date") for e in mine.values()),
        )
        started = bool(enrolled) or bool(tries)
        ordered = sorted(tries, key=lambda a: a.get("submitted_at") or current)
        rework = list(missed_by_chapter(ordered, question_chapter or {}))
        rows.append(
            {
                "user_id": uid,
                "username": student.get("username", ""),
                "joined_at": student.get("joined_at"),
                "courses": courses,
                "average_progress": average_progress,
                "quiz_attempts": len(tries),
                "quizzes_passed": sum(1 for a in tries if a.get("passed")),
                "average_quiz_score": average_quiz_score,
                "last_activity": last_activity,
                "rework_chapters": rework,
                "status": student_status(
                    started=started,
                    average_quiz_score=average_quiz_score,
                    last_activity=last_activity,
                    current=current,
                ),
            }
        )

    rows.sort(key=lambda r: (STATUS_ORDER[r["status"]], r["average_progress"] or 0, r["username"]))

    recent = current - timedelta(days=INACTIVE_DAYS)
    summary = {
        "students": len(rows),
        "active_recently": sum(
            1 for r in rows if r["last_activity"] and r["last_activity"] >= recent
        ),
        "average_progress": mean(
            [r["average_progress"] for r in rows if r["average_progress"] is not None]
        ),
        "average_quiz_score": mean([float(a["percentage"]) for a in attempts]),
        "struggling": sum(1 for r in rows if r["status"] == "struggling"),
        "inactive": sum(1 for r in rows if r["status"] == "inactive"),
        "not_started": sum(1 for r in rows if r["status"] == "not_started"),
        "to_rework": sum(1 for r in rows if r["rework_chapters"]),
    }
    return {"summary": summary, "students": rows}
