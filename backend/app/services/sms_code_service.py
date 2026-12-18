"""
Codes à 6 chiffres envoyés par SMS (vérifier un numéro, réinitialiser un mot de passe).

- Seule une empreinte HMAC du code est gardée dans Redis : une fuite de Redis ne donne pas de code.
- Valable SMS_CODE_TTL_MINUTES ; 5 essais au plus, puis le code est détruit.
- Usage unique : la suppression de la clé désigne un seul gagnant, même pour deux requêtes simultanées.
- Anti-abus (chaque SMS coûte) : 1 SMS par minute et 5 par jour pour un même numéro,
  et un plafond quotidien global SMS_DAILY_LIMIT.
"""

import hashlib
import hmac
import logging
import secrets
from datetime import UTC, datetime

from fastapi import HTTPException, status

from app.core.config import settings
from app.core.redis import redis_client
from app.services.sms_service import send_sms

logger = logging.getLogger(__name__)

ESSAIS_MAX = 5
ATTENTE_SECONDES = 60
SMS_PAR_JOUR_ET_NUMERO = 5

MESSAGES = {
    "verify": "Sira Mathlab : ton code de vérification est {code}. Il expire dans {minutes} min. Ne le donne à personne.",
    "confirm": "Sira Mathlab : code pour ajouter ce numéro à ton compte : {code}. Il expire dans {minutes} min.",
    "reset": "Sira Mathlab : code pour choisir un nouveau mot de passe : {code}. Il expire dans {minutes} min. "
    "Si tu n'as rien demandé, ignore ce message.",
}


def _empreinte(objet: str, telephone: str, code: str) -> str:
    cle = settings.JWT_SECRET_KEY.encode()
    return hmac.new(cle, f"{objet}:{telephone}:{code}".encode(), hashlib.sha256).hexdigest()


def _cle(objet: str, telephone: str) -> str:
    return f"smscode:{objet}:{telephone}"


def _jour() -> str:
    return datetime.now(UTC).strftime("%Y%m%d")


async def reserver_envoi(telephone: str) -> None:
    """À appeler AVANT de chercher le compte : même comportement que le numéro existe ou non.
    Lève 429 si un code vient d'être envoyé ou si le quota du jour est atteint."""
    if not await redis_client.set(f"sms:attente:{telephone}", 1, ex=ATTENTE_SECONDES, nx=True):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Un code vient d'être envoyé à ce numéro. Réessaie dans une minute.",
        )
    cle_jour = f"sms:jour:{_jour()}:{telephone}"
    async with redis_client.pipeline(transaction=True) as pipe:
        pipe.incr(cle_jour)
        pipe.expire(cle_jour, 86400)
        envoyes, _ = await pipe.execute()
    if envoyes > SMS_PAR_JOUR_ET_NUMERO:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Trop de codes demandés pour ce numéro aujourd'hui. Réessaie demain.",
        )


async def _sous_le_plafond_global() -> bool:
    cle = f"sms:jour:{_jour()}:total"
    async with redis_client.pipeline(transaction=True) as pipe:
        pipe.incr(cle)
        pipe.expire(cle, 86400)
        total, _ = await pipe.execute()
    if total > settings.SMS_DAILY_LIMIT:
        logger.error(
            "Plafond quotidien de SMS atteint (%s) : envoi refusé", settings.SMS_DAILY_LIMIT
        )
        return False
    return True


async def envoyer_code(objet: str, telephone: str, user_id: str) -> bool:
    """Crée un code (remplace le précédent) et l'envoie. Renvoie False si le SMS n'est pas parti."""
    if not await _sous_le_plafond_global():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="L'envoi de SMS est momentanément indisponible. Réessaie plus tard.",
        )
    code = f"{secrets.randbelow(1_000_000):06d}"
    cle = _cle(objet, telephone)
    async with redis_client.pipeline(transaction=True) as pipe:
        pipe.delete(cle)
        pipe.hset(cle, mapping={"h": _empreinte(objet, telephone, code), "u": user_id, "n": 0})
        pipe.expire(cle, settings.SMS_CODE_TTL_MINUTES * 60)
        await pipe.execute()
    message = MESSAGES[objet].format(code=code, minutes=settings.SMS_CODE_TTL_MINUTES)
    return await send_sms(telephone, message)


async def verifier_code(objet: str, telephone: str, code: str) -> str | None:
    """Renvoie l'identifiant du compte si le code est bon (et le détruit), sinon None."""
    cle = _cle(objet, telephone)
    # L'essai est compté AVANT la comparaison : pas de course possible pour dépasser 5 essais
    essais = await redis_client.hincrby(cle, "n", 1)
    donnees = await redis_client.hgetall(cle)
    if not donnees.get("h"):
        await redis_client.delete(cle)  # hincrby a pu créer une clé vide
        return None
    if essais > ESSAIS_MAX:
        await redis_client.delete(cle)
        return None
    if not hmac.compare_digest(donnees["h"], _empreinte(objet, telephone, (code or "").strip())):
        if essais >= ESSAIS_MAX:
            await redis_client.delete(cle)
        return None
    # Usage unique : seule la requête qui supprime la clé gagne
    if await redis_client.delete(cle) != 1:
        return None
    return donnees.get("u")
