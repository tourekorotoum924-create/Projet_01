"""
Envoi d'e-mails par SMTP (bibliothèque standard, aucune dépendance).

- SMTP_HOST non défini : en développement l'e-mail est affiché dans les logs ; en production
  seul un avertissement est journalisé (les liens contiennent des jetons : jamais dans les logs).
- ENVIRONMENT=test : les e-mails vont dans OUTBOX (lu par les tests).
"""

import asyncio
import html as html_lib
import logging
import smtplib
import ssl
from email.message import EmailMessage

from app.core.config import settings

logger = logging.getLogger(__name__)

OUTBOX: list[dict] = []
_tasks: set[asyncio.Task] = set()


def _build(to: str, subject: str, text: str, html: str | None) -> EmailMessage:
    message = EmailMessage()
    message["From"] = settings.SMTP_FROM or "Sira Mathlab <no-reply@localhost>"
    message["To"] = to
    message["Subject"] = subject
    message.set_content(text)
    if html:
        message.add_alternative(html, subtype="html")
    return message


def _send_sync(message: EmailMessage) -> None:
    context = ssl.create_default_context()
    if settings.SMTP_PORT == 465:
        with smtplib.SMTP_SSL(
            settings.SMTP_HOST, settings.SMTP_PORT, timeout=10, context=context
        ) as smtp:
            if settings.SMTP_USER:
                smtp.login(settings.SMTP_USER, settings.SMTP_PASSWORD or "")
            smtp.send_message(message)
        return

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=10) as smtp:
        if settings.SMTP_STARTTLS:
            smtp.starttls(context=context)
        if settings.SMTP_USER:
            smtp.login(settings.SMTP_USER, settings.SMTP_PASSWORD or "")
        smtp.send_message(message)


async def send_email(to: str, subject: str, text: str, html: str | None = None) -> bool:
    """Renvoie True si l'e-mail est parti. Ne lève jamais : un e-mail raté ne doit rien casser."""
    if settings.ENVIRONMENT == "test":
        OUTBOX.append({"to": to, "subject": subject, "text": text, "html": html})
        return True

    if not settings.SMTP_HOST:
        if settings.is_production:
            logger.warning("E-mail non envoyé (SMTP non configuré) : %s", subject)
        else:
            logger.info(
                "E-mail non envoyé (SMTP non configuré), contenu affiché ici :\nÀ : %s\nObjet : %s\n\n%s",
                to,
                subject,
                text,
            )
        return False

    try:
        await asyncio.to_thread(_send_sync, _build(to, subject, text, html))
        return True
    except Exception:
        logger.exception("Échec d'envoi d'e-mail (%s)", subject)
        return False


async def _guard(coro) -> None:
    try:
        await coro
    except Exception:
        logger.exception("Tâche d'e-mail en échec")


def fire_and_forget(coro) -> None:
    """Lance l'envoi sans faire attendre la réponse HTTP (et sans révéler par le temps de réponse
    si une adresse existe)."""
    task = asyncio.create_task(_guard(coro))
    _tasks.add(task)
    task.add_done_callback(_tasks.discard)


async def wait_for_emails() -> None:
    """Pour les tests : attend la fin des envois en cours."""
    if _tasks:
        await asyncio.gather(*list(_tasks), return_exceptions=True)


# ---------------------------------------------------------------- modèles de messages


def _wrap(
    title: str, paragraphs: list[str], link: str | None = None, button: str | None = None
) -> str:
    body = "".join(f"<p>{html_lib.escape(p)}</p>" for p in paragraphs)
    if link and button:
        body += f'<p><a href="{html_lib.escape(link, quote=True)}" style="background:#2b6cb0;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">{html_lib.escape(button)}</a></p>'
        body += (
            f"<p style='color:#666;font-size:12px'>Ou copiez ce lien : {html_lib.escape(link)}</p>"
        )
    return f"<div style='font-family:sans-serif;max-width:560px'><h2>{html_lib.escape(title)}</h2>{body}</div>"


def verification_email(username: str, link: str) -> tuple[str, str, str]:
    subject = "Confirmez votre adresse e-mail"
    text = f"Bonjour {username},\n\nConfirmez votre adresse e-mail en ouvrant ce lien (valable 48 h) :\n{link}\n\nSi vous n'avez pas créé de compte, ignorez ce message."
    html = _wrap(
        subject,
        [f"Bonjour {username},", "Confirmez votre adresse e-mail (lien valable 48 h)."],
        link,
        "Confirmer mon adresse",
    )
    return subject, text, html


def email_changed_email(username: str, new_email: str) -> tuple[str, str, str]:
    """Envoyé à l'ANCIENNE adresse : la personne est prévenue si ce n'est pas elle."""
    subject = "Votre adresse e-mail a été modifiée"
    text = (
        f"Bonjour {username},\n\nL'adresse e-mail de votre compte a été remplacée par {new_email}.\n\n"
        "Si vous n'êtes pas à l'origine de ce changement, contactez immédiatement l'administration du site."
    )
    html = _wrap(
        subject,
        [
            f"Bonjour {username},",
            f"L'adresse e-mail de votre compte a été remplacée par {new_email}.",
            "Si vous n'êtes pas à l'origine de ce changement, contactez immédiatement l'administration du site.",
        ],
        None,
        None,
    )
    return subject, text, html


def reset_email(username: str, link: str, minutes: int) -> tuple[str, str, str]:
    subject = "Réinitialisation de votre mot de passe"
    text = f"Bonjour {username},\n\nPour choisir un nouveau mot de passe, ouvrez ce lien (valable {minutes} minutes) :\n{link}\n\nSi vous n'avez rien demandé, ignorez ce message : votre mot de passe reste inchangé."
    html = _wrap(
        subject,
        [
            f"Bonjour {username},",
            f"Choisissez un nouveau mot de passe (lien valable {minutes} minutes).",
            "Si vous n'avez rien demandé, ignorez ce message.",
        ],
        link,
        "Choisir un mot de passe",
    )
    return subject, text, html


def certificate_email(
    username: str, course_title: str, number: str, link: str
) -> tuple[str, str, str]:
    subject = f"Félicitations : attestation « {course_title} »"
    text = f"Bonjour {username},\n\nVous avez terminé « {course_title} ». Votre attestation porte le numéro {number}.\nVoir mes attestations : {link}"
    html = _wrap(
        subject,
        [
            f"Bonjour {username},",
            f"Vous avez terminé « {course_title} ».",
            f"Numéro d'attestation : {number}",
        ],
        link,
        "Voir mes attestations",
    )
    return subject, text, html


def payment_confirmed_email(username: str, label: str, link: str) -> tuple[str, str, str]:
    subject = "Paiement confirmé"
    text = f"Bonjour {username},\n\nVotre paiement est confirmé : {label}.\n{link}"
    html = _wrap(
        subject,
        [f"Bonjour {username},", f"Votre paiement est confirmé : {label}."],
        link,
        "Ouvrir la plateforme",
    )
    return subject, text, html
