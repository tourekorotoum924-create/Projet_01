"""Rapports hebdomadaires : textes des SMS aux parents et de l'e-mail aux enseignants (fonctions pures).

Les SMS restent dans l'alphabet GSM (sans « ê », « ç »…) : un seul caractère hors alphabet ferait passer
le message en Unicode, limité à 70 caractères par SMS, et multiplierait le coût.
"""

import unicodedata

SMS_SEGMENT = 160
SMS_MAX = 2 * 153  # deux SMS concaténés au plus

# Caractères accentués présents dans l'alphabet GSM 03.38 (gardés tels quels)
GSM_ACCENTS = set("éèùìòÉÄÖÑÜäöñüàÇ")


def gsm_safe(text: str) -> str:
    """« Hélène révise ç â ê » -> « Hélène révise c a e » : retire les accents hors alphabet GSM."""
    out = []
    for ch in text.replace("’", "'"):
        if ch in GSM_ACCENTS or ch.isascii():
            out.append(ch)
        else:
            base = unicodedata.normalize("NFD", ch)[0]
            out.append(base if base.isascii() else "")
    return "".join(out)


def _cut(text: str, limit: int) -> str:
    return text if len(text) <= limit else text[: limit - 3].rstrip(" ,") + "..."


def invite_sms(student: str, link: str, plural: bool = False) -> str:
    """« Awa souhaite… son bilan » ; pour une fratrie : « Awa et Issa souhaitent… leur bilan »."""
    verb, their = ("souhaitent", "leur") if plural else ("souhaite", "son")
    return gsm_safe(
        f"Sira Mathlab : {student} {verb} vous envoyer chaque dimanche {their} bilan de mathématiques. "
        f"Pour accepter : {link}"
    )


def weekly_sms(*, student: str, stats: dict, stop_link: str) -> str:
    """stats : lessons, quizzes, quizzes_passed, progress (0-100 ou None), rework (titres de chapitres)."""
    head = f"Sira Mathlab - Bilan de {student} : "
    tail = f" Arrêt : {stop_link}"
    if stats["lessons"] == 0 and stats["quizzes"] == 0:
        body = "aucune activité cette semaine."
    else:
        body = f"{stats['lessons']} leçon(s), {stats['quizzes_passed']} quiz réussi(s) sur {stats['quizzes']}."
    if stats.get("progress") is not None:
        body += f" Progression {round(stats['progress'])}%."
    rework = stats.get("rework") or []
    if rework:
        room = SMS_MAX - len(gsm_safe(head + body + tail)) - len(" A revoir : ")
        body += " À revoir : " + _cut(", ".join(rework), max(room, 10))
    return gsm_safe(head + body + tail)[:SMS_MAX]


def week_label(start) -> str:
    return f"semaine du {start:%d/%m}"


def teacher_email(
    *, teacher: str, classroom: str, board: dict, link: str, week: str
) -> tuple[str, str, str]:
    """Résumé de la classe pour l'enseignant (sujet, texte, html) à partir du tableau de bord."""
    from app.services.email_service import _wrap  # import tardif : ce module reste testable seul

    s = board["summary"]
    to_help = [r for r in board["students"] if r["status"] in ("struggling", "inactive")]
    label = {"struggling": "en difficulté", "inactive": "inactif"}
    lines = [
        f"Bonjour {teacher},",
        (
            f"Voici le bilan de la classe « {classroom} » ({week}) : {s['students']} élève(s), "
            f"{s['active_recently']} actif(s) cette semaine."
        ),
    ]
    if s.get("average_quiz_score") is not None:
        lines.append(f"Moyenne aux quiz : {s['average_quiz_score']} %.")
    if to_help:
        names = ", ".join(f"{r['username']} ({label[r['status']]})" for r in to_help[:10])
        more = f" et {len(to_help) - 10} autre(s)" if len(to_help) > 10 else ""
        lines.append(f"À suivre : {names}{more}.")
    else:
        lines.append("Aucun élève en difficulté ni inactif cette semaine.")
    if s.get("to_rework"):
        lines.append(f"{s['to_rework']} élève(s) ont un parcours de remédiation en cours.")
    hard = [c for c in board.get("chapters", []) if c["success_rate"] < 70][:3]
    if hard:
        lines.append(
            "Chapitres à reprendre en classe : "
            + ", ".join(f"{c['chapter_title']} ({c['success_rate']} % de réussite)" for c in hard)
            + "."
        )
    subject = f"Bilan de la semaine : {classroom}"
    text = "\n\n".join(lines) + f"\n\nTableau de bord : {link}"
    return subject, text, _wrap(subject, lines, link, "Ouvrir le tableau de bord")
