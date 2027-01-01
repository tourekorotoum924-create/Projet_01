"""
Envoi d'e-mails : API HTTP de Brevo (recommandée) ou SMTP.

- Fournisseur choisi par EMAIL_PROVIDER ("auto" : Brevo si BREVO_API_KEY, sinon SMTP si SMTP_HOST).
- L'API Brevo est un simple appel HTTPS : pas de port SMTP bloqué par l'hébergeur, erreurs claires.
  En cas d'échec (réseau, 429, 5xx), un second essai est fait ; puis le SMTP sert de secours s'il est configuré.
- Aucun fournisseur : en développement l'e-mail est affiché dans les logs ; en production seul un
  avertissement est journalisé (les liens contiennent des jetons : jamais dans les logs).
- ENVIRONMENT=test : les e-mails vont dans OUTBOX (lu par les tests).
"""

import asyncio
import html as html_lib
import logging
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import parseaddr

import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)

OUTBOX: list[dict] = []
_tasks: set[asyncio.Task] = set()

EXPEDITEUR_PAR_DEFAUT = "Sira MathLab <no-reply@localhost>"
# Remplaçables par les tests (faux serveur HTTP, pas d'attente entre deux essais)
_http_transport: httpx.AsyncBaseTransport | None = None
_PAUSE_AVANT_NOUVEL_ESSAI = 1.0


class BrevoError(Exception):
    """Refus ou panne de l'API Brevo. Le message ne contient jamais la clé."""

    def __init__(self, status: int | None, detail: str):
        self.status = status
        super().__init__(f"HTTP {status} : {detail}" if status else detail)


def _build(to: str, subject: str, text: str, html: str | None) -> EmailMessage:
    message = EmailMessage()
    message["From"] = settings.SMTP_FROM or EXPEDITEUR_PAR_DEFAUT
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


def _expediteur() -> dict:
    """« Sira MathLab <no-reply@domaine> » → {"name": "Sira MathLab", "email": "no-reply@domaine"}."""
    nom, adresse = parseaddr(settings.SMTP_FROM or EXPEDITEUR_PAR_DEFAUT)
    expediteur = {"email": adresse or "no-reply@localhost"}
    if nom:
        expediteur["name"] = nom
    return expediteur


def _texte_en_html(text: str) -> str:
    return f"<div style='font-family:sans-serif;white-space:pre-wrap'>{html_lib.escape(text)}</div>"


def _detail_erreur(reponse: httpx.Response) -> str:
    try:
        corps = reponse.json()
        if isinstance(corps, dict):
            return str(corps.get("message") or corps.get("code") or corps)[:300]
    except ValueError:
        pass
    return reponse.text[:300]


async def _send_brevo(to: str, subject: str, text: str, html: str | None) -> None:
    """Envoie par l'API Brevo. Lève BrevoError si l'e-mail n'est pas accepté."""
    corps = {
        "sender": _expediteur(),
        "to": [{"email": to}],
        "subject": subject,
        "htmlContent": html or _texte_en_html(text),  # obligatoire pour Brevo
        "textContent": text,
    }
    entetes = {
        "api-key": settings.BREVO_API_KEY or "",
        "accept": "application/json",
        "content-type": "application/json",
    }
    async with httpx.AsyncClient(timeout=10, transport=_http_transport) as client:
        for essai in (1, 2):
            dernier = essai == 2
            try:
                reponse = await client.post(settings.BREVO_API_URL, json=corps, headers=entetes)
            except httpx.TransportError as exc:
                if dernier:
                    raise BrevoError(None, f"réseau : {type(exc).__name__}") from None
                await asyncio.sleep(_PAUSE_AVANT_NOUVEL_ESSAI)
                continue
            if reponse.is_success:
                return
            # Trop de requêtes ou panne passagère : un second essai ; sinon (400, 401…) inutile d'insister
            if not dernier and (reponse.status_code == 429 or reponse.status_code >= 500):
                await asyncio.sleep(_PAUSE_AVANT_NOUVEL_ESSAI)
                continue
            raise BrevoError(reponse.status_code, _detail_erreur(reponse))


def fournisseur() -> str:
    """Fournisseur effectif : "brevo", "smtp" ou "log" (aucun envoi)."""
    choix = settings.EMAIL_PROVIDER
    if choix == "auto":
        return "brevo" if settings.BREVO_API_KEY else "smtp" if settings.SMTP_HOST else "log"
    if choix == "brevo" and not settings.BREVO_API_KEY:
        return "log"
    if choix == "smtp" and not settings.SMTP_HOST:
        return "log"
    return choix


async def _send_smtp(to: str, subject: str, text: str, html: str | None) -> bool:
    try:
        await asyncio.to_thread(_send_sync, _build(to, subject, text, html))
        return True
    except Exception:
        logger.exception("Échec d'envoi d'e-mail par SMTP (%s)", subject)
        return False


async def _deliver(to: str, subject: str, text: str, html: str | None = None) -> bool:
    mode = fournisseur()

    if mode == "log":
        if settings.is_production:
            logger.warning("E-mail non envoyé (aucun fournisseur configuré) : %s", subject)
        else:
            logger.info(
                "E-mail non envoyé (aucun fournisseur configuré), contenu affiché ici :\nÀ : %s\nObjet : %s\n\n%s",
                to,
                subject,
                text,
            )
        return False

    if mode == "brevo":
        try:
            await _send_brevo(to, subject, text, html)
            return True
        except (BrevoError, httpx.HTTPError) as exc:
            logger.error("Échec d'envoi par l'API Brevo (%s) : %s", subject, exc)
            if not settings.SMTP_HOST:
                return False
            logger.info("Nouvel essai par SMTP (%s)", subject)

    return await _send_smtp(to, subject, text, html)


async def send_email(to: str, subject: str, text: str, html: str | None = None) -> bool:
    """Renvoie True si l'e-mail est parti. Ne lève jamais : un e-mail raté ne doit rien casser."""
    if settings.ENVIRONMENT == "test":
        OUTBOX.append({"to": to, "subject": subject, "text": text, "html": html})
        return True
    try:
        return await _deliver(to, subject, text, html)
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


def _entete() -> str:
    """Logo et nom. L'image n'est ajoutée que si le site est public (https) : sinon elle ne s'afficherait pas."""
    image = ""
    if settings.PUBLIC_URL.startswith("https://"):
        adresse = html_lib.escape(f"{settings.PUBLIC_URL.rstrip('/')}/icon-192.png", quote=True)
        image = (
            f'<td style="padding-right:12px"><img src="{adresse}" width="44" height="44" alt="" '
            'style="display:block;border:0;border-radius:10px"></td>'
        )
    return (
        '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px"><tr>'
        f'{image}<td style="font-size:20px;font-weight:bold;color:#232B7A">Sira MathLab</td></tr></table>'
    )


def _wrap(
    title: str, paragraphs: list[str], link: str | None = None, button: str | None = None
) -> str:
    body = "".join(f"<p>{html_lib.escape(p)}</p>" for p in paragraphs)
    if link and button:
        body += f'<p><a href="{html_lib.escape(link, quote=True)}" style="background:#232B7A;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">{html_lib.escape(button)}</a></p>'
        body += (
            f"<p style='color:#666;font-size:12px'>Ou copiez ce lien : {html_lib.escape(link)}</p>"
        )
    return f"<div style='font-family:sans-serif;max-width:560px'>{_entete()}<h2>{html_lib.escape(title)}</h2>{body}</div>"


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
