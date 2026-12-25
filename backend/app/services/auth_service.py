# app/services/auth_service.py

from datetime import UTC, datetime, timedelta
from uuid import uuid4

from bson import ObjectId
from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.core.config import settings
from app.core.database import users_collection
from app.core.security import (
    DUMMY_PASSWORD_HASH,
    check_login_allowed,
    create_access_token,
    create_refresh_token,
    create_session,
    decode_token,
    delete_session,
    hash_password_async,
    record_failed_login,
    reset_failed_login,
    revoke_user_sessions,
    rotate_refresh_token,
    store_refresh_token,
    verify_password_async,
    verify_refresh_token,
)
from app.schemas.auth import (
    ChangePasswordSchema,
    LoginSchema,
    RegisterSchema,
)
from app.services.email_service import (
    email_changed_email,
    fire_and_forget,
    reset_email,
    send_email,
    verification_email,
)
from app.services.email_token_service import consume_token, create_token
from app.services.sms_code_service import envoyer_code, reserver_envoi, verifier_code

# =====================================================
# HELPERS
# =====================================================


def now() -> datetime:
    return datetime.now(UTC)


def normalize_email(email: str) -> str:
    return email.strip().lower()


def validate_object_id(value: str) -> ObjectId:
    if not ObjectId.is_valid(value):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid ObjectId format",
        )
    return ObjectId(value)


def login_keys(user: dict) -> list[str]:
    """Identifiants de connexion du compte (pour le blocage après des échecs répétés)."""
    return [k for k in (user.get("email"), user.get("phone")) if k] or [str(user["_id"])]


async def reset_failed_logins(user: dict) -> None:
    for key in login_keys(user):
        await reset_failed_login(key)


def serialize_user(user: dict, payload: dict | None = None) -> dict:
    return {
        "id": str(user["_id"]),
        "username": user["username"],
        "email": user.get("email"),
        "phone": user.get("phone"),
        "phone_pending": user.get("phone_pending"),
        "role": user.get("role", "student"),
        "roles": user.get("roles", []),
        "active": user.get("active", True),
        "is_verified": user.get("is_verified", False),
        "two_factor_enabled": bool(user.get("totp_enabled")),
        "must_change_password": bool(user.get("must_change_password")),
        "organization_id": user.get("organization_id"),
        "org_role": user.get("org_role"),
        # Administrateur connecté sans 2FA alors qu'elle est exigée : droits de formateur seulement
        "admin_2fa_pending": bool(payload and payload.get("admin_2fa_pending")),
    }


def build_claims(user: dict, session_id: str, mfa: bool = False) -> dict:
    """Claims construites depuis la base : rôle et état toujours à jour.

    `mfa` : la session a été ouverte avec le second facteur. Si la 2FA est exigée des administrateurs et
    que la session ne l'a pas, les droits d'administration ne sont PAS mis dans le jeton : toutes les
    vérifications (require_admin, accès aux cours des autres…) les refusent d'elles-mêmes.
    """
    role = user.get("role", "student")
    roles = user.get("roles") or [role]
    claims = {
        "sub": str(user["_id"]),
        "sid": session_id,
        "email": user.get("email"),
        "username": user["username"],
        "role": role,
        "roles": roles,
        "mfa": mfa,
    }
    if user.get("must_change_password"):
        claims["pwd_change"] = (
            True  # seul le changement de mot de passe est permis (voir security.py)
        )
    if role == "admin" and settings.admin_2fa_required and not mfa:
        claims["role"] = "instructor"
        claims["roles"] = [r for r in roles if r != "admin"] or ["instructor"]
        if "instructor" not in claims["roles"]:
            claims["roles"].append("instructor")
        claims["admin_2fa_pending"] = True
    return claims


async def open_session(user: dict, mfa: bool = False) -> dict:
    """Crée une session et ses jetons (connexion, connexion après le code 2FA, activation de la 2FA)."""
    session_id = str(uuid4())
    claims = build_claims(user, session_id, mfa=mfa)
    access_token = create_access_token(claims)
    refresh_token = create_refresh_token(claims)
    await create_session(str(user["_id"]), session_id)
    await store_refresh_token(session_id, refresh_token)
    return {"access_token": access_token, "refresh_token": refresh_token, "token_type": "Bearer"}


# =====================================================
# REGISTER
# =====================================================


async def register_user(data: RegisterSchema) -> dict:
    # Libère les noms d'utilisateur gardés par des inscriptions par téléphone jamais confirmées
    await purge_unconfirmed_signups()
    email = normalize_email(data.email) if data.email else None
    phone = data.phone

    if phone:
        # Un numéro déjà vérifié par un autre compte ne peut pas être repris
        if await users_collection.find_one({"phone": phone}, {"_id": 1}):
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Phone already exists")
        await reserver_envoi(phone)  # 429 si un code vient d'être envoyé à ce numéro

    user = {
        "username": data.username.strip(),
        "password": await hash_password_async(data.password),
        # Le rôle n'est JAMAIS choisi par le client : l'administration le modifie ensuite
        "role": "student",
        "roles": ["student"],
        "active": True,
        "is_verified": False,
        "created_at": now(),
        "updated_at": None,
    }
    if email:
        user["email"] = email
    if phone:
        # Le numéro n'appartient au compte qu'après le code reçu par SMS
        user["phone_pending"] = phone
        user["phone_pending_signup"] = True

    try:
        result = await users_collection.insert_one(user)
    except DuplicateKeyError as exc:
        # Nécessite les index uniques (voir ensure_indexes)
        key_pattern = (exc.details or {}).get("keyPattern", {})
        field = "Username" if "username" in key_pattern else "Email"
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"{field} already exists",
        )

    # E-mail de confirmation, envoyé en arrière-plan : l'inscription n'attend pas le serveur SMTP
    if email:
        fire_and_forget(_send_verification(user))
    if phone:
        await envoyer_code("verify", phone, str(result.inserted_id))

    return {
        "success": True,
        "message": "User registered successfully",
        "user_id": str(result.inserted_id),
        "phone_verification_required": bool(phone),
        "phone": phone,
    }


# =====================================================
# LOGIN
# =====================================================


async def login_user(data: LoginSchema) -> dict:
    # Identifiant : l'e-mail, ou le numéro de téléphone (seulement s'il a été vérifié)
    if data.email:
        identifier = normalize_email(data.email)
        query = {"email": identifier}
    elif data.phone:
        identifier = data.phone
        query = {"phone": identifier}
    else:
        # Identifiant : seulement pour les comptes créés par une école (les pseudos des autres sont publics)
        identifier = data.username.strip().lower()
        query = {"username": identifier, "login_username": True}

    # Blocage après 5 échecs : vérifié AVANT de calculer le hash
    await check_login_allowed(identifier)

    user = await users_collection.find_one(query)
    pending = None
    if not user and data.phone:
        # Inscription par téléphone pas encore confirmée par le code SMS
        pending = await users_collection.find_one(
            {"phone_pending": identifier, "phone_pending_signup": True}
        )

    # Même coût de calcul que le compte existe ou non
    candidate = user or pending
    password_ok = await verify_password_async(
        data.password,
        candidate["password"] if candidate else DUMMY_PASSWORD_HASH,
    )

    if pending and password_ok:
        # Mot de passe correct : on peut dire qu'il reste à confirmer le numéro (le frontend propose le code)
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Phone not verified")

    if not user or not password_ok:
        await record_failed_login(identifier)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )

    # Après le mot de passe : on ne révèle pas l'état d'un compte à un inconnu
    if not user.get("active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account disabled",
        )

    # Mot de passe provisoire (import par une école) jamais remplacé : il expire au bout de 30 jours
    expires = user.get("temp_password_expires_at")
    if user.get("must_change_password") and expires and expires < now():
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Temporary password expired",
        )

    # Double authentification : mot de passe correct, mais la session ne s'ouvre qu'avec le code
    if user.get("totp_enabled"):
        from app.services.two_factor_service import create_challenge

        return {
            "success": True,
            "message": "Two-factor code required",
            "user": None,
            "two_factor_required": True,
            "challenge": await create_challenge(str(user["_id"])),
            "tokens": None,
        }

    await reset_failed_logins(user)
    tokens = await open_session(user)
    claims = decode_token(tokens["access_token"])
    return {
        "success": True,
        "message": "Login successful",
        "user": serialize_user(user, claims),
        # Lus par la route pour poser les cookies, puis retirés par response_model
        "tokens": tokens,
    }


async def login_second_step(challenge: str, code: str) -> dict:
    """Deuxième étape de la connexion : code de l'application ou code de secours."""
    from app.services.two_factor_service import complete_challenge

    user = await complete_challenge(challenge, code)
    await reset_failed_logins(user)
    tokens = await open_session(user, mfa=True)
    return {
        "success": True,
        "message": "Login successful",
        "user": serialize_user(user, decode_token(tokens["access_token"])),
        "tokens": tokens,
    }


# =====================================================
# REFRESH TOKEN
# =====================================================


async def refresh_user(refresh_token: str) -> dict:
    payload = await verify_refresh_token(refresh_token)

    # Le rôle et l'état viennent de la base, pas de l'ancien token
    user = await users_collection.find_one({"_id": validate_object_id(payload["sub"])})
    if not user or not user.get("active", True):
        await delete_session(payload["sid"])
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session invalide",
        )

    # La session garde le niveau d'authentification de sa connexion (avec ou sans 2FA)
    claims = build_claims(user, payload["sid"], mfa=bool(payload.get("mfa")))
    access_token = create_access_token(claims)

    # None = une autre requête vient de faire la rotation : on ne touche pas au cookie
    new_refresh_token = await rotate_refresh_token(
        refresh_token,
        claims,
        is_previous=payload.get("_prev", False),
    )

    return {
        "success": True,
        "message": "Token refreshed",
        "access_token": access_token,
        "refresh_token": new_refresh_token,
        "token_type": "Bearer",
    }


# =====================================================
# LOGOUT
# =====================================================


def _session_id_from(token: str | None) -> str | None:
    """Lit le sid même si le token est expiré (la signature reste vérifiée)."""
    if not token:
        return None
    try:
        return decode_token(token, verify_exp=False).get("sid")
    except HTTPException:
        return None


async def logout_user(
    refresh_token: str | None,
    access_token: str | None = None,
) -> dict:
    # Ne lève jamais d'erreur : sinon la route ne supprimerait pas les cookies
    # et la personne resterait connectée côté serveur.
    sid = _session_id_from(refresh_token) or _session_id_from(access_token)
    if sid:
        await delete_session(sid)

    return {"success": True, "message": "Logged out successfully"}


# =====================================================
# CHANGE PASSWORD
# =====================================================


async def change_password(
    user_id: str,
    data: ChangePasswordSchema,
    current_session_id: str | None = None,
) -> dict:
    object_id = validate_object_id(user_id)

    user = await users_collection.find_one({"_id": object_id})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    if not await verify_password_async(data.old_password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect",
        )

    if data.new_password == data.old_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different",
        )

    await users_collection.update_one(
        {"_id": object_id},
        {
            "$set": {
                "password": await hash_password_async(data.new_password),
                "updated_at": now(),
            },
            "$unset": {"must_change_password": "", "temp_password_expires_at": ""},
        },
    )

    # Les autres appareils (peut-être celui d'un voleur de compte) sont déconnectés
    await revoke_user_sessions(user_id, except_sid=current_session_id)

    return {"success": True, "message": "Password changed successfully"}


# =====================================================
# CURRENT USER
# =====================================================


async def get_current_user_info(user_id: str, payload: dict | None = None) -> dict:
    user = await users_collection.find_one({"_id": validate_object_id(user_id)})

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    if not user.get("active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account disabled",
        )

    return serialize_user(user, payload)


# =====================================================
# E-MAIL : VÉRIFICATION D'ADRESSE ET MOT DE PASSE OUBLIÉ
# =====================================================


def _public_link(path: str, token: str) -> str:
    return f"{settings.PUBLIC_URL.rstrip('/')}/{path}?token={token}"


async def _send_verification(user: dict) -> None:
    # Le jeton est lié à l'adresse : après un changement d'adresse, un ancien lien ne valide pas la nouvelle
    subject_id = f"{user['_id']}|{user['email']}"
    token = await create_token("verify", subject_id, settings.VERIFY_TOKEN_TTL_HOURS * 3600)
    subject, text, html = verification_email(user["username"], _public_link("verify-email", token))
    await send_email(user["email"], subject, text, html)


async def send_verification(user: dict) -> None:
    """E-mail de confirmation d'adresse (inscription, changement d'adresse)."""
    await _send_verification(user)


async def notify_email_changed(old_email: str, username: str, new_email: str) -> None:
    subject, text, html = email_changed_email(username, new_email)
    await send_email(old_email, subject, text, html)


async def _send_reset(user: dict) -> None:
    minutes = settings.RESET_TOKEN_TTL_MINUTES
    token = await create_token("reset", str(user["_id"]), minutes * 60)
    subject, text, html = reset_email(
        user["username"], _public_link("reset-password", token), minutes
    )
    await send_email(user["email"], subject, text, html)


GENERIC_FORGOT = {
    "success": True,
    "message": "If an account exists for this address, an e-mail has been sent.",
}


async def forgot_password(email: str) -> dict:
    user = await users_collection.find_one({"email": normalize_email(email)})
    if user and user.get("active", True):
        fire_and_forget(_send_reset(user))
    # Même réponse que l'adresse existe ou non : on ne révèle pas qui est inscrit
    return GENERIC_FORGOT


async def reset_password(token: str, new_password: str) -> dict:
    user_id = await consume_token("reset", token)  # à usage unique
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired token"
        )

    user = await users_collection.find_one({"_id": validate_object_id(user_id)})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired token"
        )

    await users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "password": await hash_password_async(new_password),
                # Avoir reçu l'e-mail prouve que la personne contrôle cette adresse
                "is_verified": True,
                "updated_at": now(),
            }
        },
    )
    await revoke_user_sessions(user_id)  # toutes les sessions sont fermées
    await reset_failed_logins(user)  # et un compte bloqué par des échecs se débloque
    return {"success": True, "message": "Password updated"}


async def verify_email(token: str) -> dict:
    value = await consume_token("verify", token)
    if not value:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired token"
        )

    # « id|adresse » ; les jetons émis avant ce format ne contiennent que l'identifiant
    user_id, _, email = value.partition("|")
    query: dict = {"_id": validate_object_id(user_id)}
    if email:
        query["email"] = email  # l'adresse a changé depuis l'envoi : le lien ne vaut plus rien
    result = await users_collection.update_one(
        query, {"$set": {"is_verified": True, "updated_at": now()}}
    )
    if result.matched_count == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired token"
        )
    return {"success": True, "message": "Email verified"}


async def resend_verification(user_id: str) -> dict:
    user = await users_collection.find_one({"_id": validate_object_id(user_id)})
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if not user.get("email"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No email address")
    if user.get("is_verified"):
        return {"success": True, "message": "Email already verified"}

    fire_and_forget(_send_verification(user))
    return {"success": True, "message": "Verification email sent"}


# =====================================================
# TÉLÉPHONE : CODES SMS
# =====================================================

SIGNUP_CODE_WINDOW_HOURS = 24
UNCONFIRMED_SIGNUP_MAX_AGE_HOURS = 48


async def purge_unconfirmed_signups() -> int:
    """Inscriptions par téléphone jamais confirmées depuis 48 h : le compte est supprimé s'il n'a pas
    d'e-mail (personne ne peut s'y connecter) ; sinon, seul le numéro en attente est retiré.
    Appelée au démarrage et à chaque inscription (requête indexée, peu coûteuse)."""
    cutoff = now() - timedelta(hours=UNCONFIRMED_SIGNUP_MAX_AGE_HOURS)
    old = {"phone_pending_signup": True, "created_at": {"$lt": cutoff}}
    deleted = await users_collection.delete_many(
        {**old, "phone": {"$exists": False}, "email": {"$exists": False}}
    )
    await users_collection.update_many(
        old, {"$unset": {"phone_pending": "", "phone_pending_signup": ""}}
    )
    return deleted.deleted_count


INVALID_CODE = "Code incorrect ou expiré"
GENERIC_PHONE_FORGOT = {
    "success": True,
    "message": "If an account uses this phone number, a code has been sent by SMS.",
}


def _phone_conflict() -> HTTPException:
    return HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Phone already exists")


async def _signup_pending(phone: str) -> dict | None:
    """Compte créé avec ce numéro, pas encore confirmé, il y a moins de 24 h."""
    user = await users_collection.find_one({"phone_pending": phone, "phone_pending_signup": True})
    if not user:
        return None
    created = user.get("created_at")
    if created and created.tzinfo is None:
        created = created.replace(tzinfo=UTC)
    if created and (now() - created).total_seconds() > SIGNUP_CODE_WINDOW_HOURS * 3600:
        return None
    return user


async def _attach_phone(user: dict, phone: str) -> dict:
    """Le numéro est confirmé : il devient un identifiant du compte."""
    try:
        await users_collection.update_one(
            {"_id": user["_id"], "phone_pending": phone},
            {
                "$set": {"phone": phone, "phone_verified_at": now(), "updated_at": now()},
                "$unset": {"phone_pending": "", "phone_pending_signup": ""},
            },
        )
    except DuplicateKeyError:
        # Un autre compte a confirmé ce numéro entre-temps
        raise _phone_conflict()
    return await users_collection.find_one({"_id": user["_id"]})


async def resend_signup_code(phone: str) -> dict:
    """Renvoie le code d'inscription. Même réponse que le numéro soit inscrit ou non."""
    await reserver_envoi(phone)
    user = await _signup_pending(phone)
    if user:
        await envoyer_code("verify", phone, str(user["_id"]))
    return {
        "success": True,
        "message": "If this phone number is awaiting a code, a new one has been sent.",
    }


async def verify_signup_phone(phone: str, code: str) -> dict:
    """Code reçu après l'inscription : le numéro est confirmé et la personne est connectée.

    Réservé aux comptes qui viennent d'être créés avec ce numéro : un numéro ajouté plus tard
    passe par confirm_phone (connecté), sinon un code reçu par erreur ouvrirait le compte."""
    user_id = await verifier_code("verify", phone, code)
    user = await _signup_pending(phone) if user_id else None
    if not user or str(user["_id"]) != user_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=INVALID_CODE)

    user = await _attach_phone(user, phone)
    if not user.get("active", True):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account disabled")
    tokens = await open_session(user)
    return {
        "success": True,
        "message": "Phone verified",
        "user": serialize_user(user, decode_token(tokens["access_token"])),
        "tokens": tokens,
    }


async def forgot_password_phone(phone: str) -> dict:
    # Quota vérifié AVANT la recherche : même réponse que le numéro existe ou non
    await reserver_envoi(phone)
    user = await users_collection.find_one({"phone": phone})
    if user and user.get("active", True):
        await envoyer_code("reset", phone, str(user["_id"]))
    return GENERIC_PHONE_FORGOT


async def reset_password_phone(phone: str, code: str, new_password: str) -> dict:
    user_id = await verifier_code("reset", phone, code)
    user = (
        await users_collection.find_one({"_id": validate_object_id(user_id), "phone": phone})
        if user_id
        else None
    )
    if not user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=INVALID_CODE)

    await users_collection.update_one(
        {"_id": user["_id"]},
        {"$set": {"password": await hash_password_async(new_password), "updated_at": now()}},
    )
    await revoke_user_sessions(str(user["_id"]))  # toutes les sessions sont fermées
    await reset_failed_logins(user)
    return {"success": True, "message": "Password updated"}


async def _user_with_password(user_id: str, password: str) -> dict:
    user = await users_collection.find_one({"_id": validate_object_id(user_id)})
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if not await verify_password_async(password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Current password is incorrect"
        )
    return user


async def add_phone(user_id: str, phone: str, password: str) -> dict:
    """Ajoute (ou remplace) le numéro d'un compte connecté : il ne compte qu'après le code."""
    user = await _user_with_password(user_id, password)
    if user.get("phone") == phone:
        return {"success": True, "message": "Phone already verified", "phone": phone}
    if await users_collection.find_one({"phone": phone, "_id": {"$ne": user["_id"]}}, {"_id": 1}):
        raise _phone_conflict()
    await reserver_envoi(phone)
    await users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {"phone_pending": phone, "updated_at": now()},
            "$unset": {"phone_pending_signup": ""},
        },
    )
    await envoyer_code("confirm", phone, str(user["_id"]))
    return {"success": True, "message": "Code sent", "phone": phone}


async def resend_phone_code(user_id: str) -> dict:
    user = await users_collection.find_one({"_id": validate_object_id(user_id)})
    phone = user.get("phone_pending") if user else None
    if not phone:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="No phone awaiting a code"
        )
    await reserver_envoi(phone)
    await envoyer_code("confirm", phone, user_id)
    return {"success": True, "message": "Code sent", "phone": phone}


async def confirm_phone(user_id: str, code: str) -> dict:
    user = await users_collection.find_one({"_id": validate_object_id(user_id)})
    phone = user.get("phone_pending") if user else None
    if not phone or await verifier_code("confirm", phone, code) != user_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=INVALID_CODE)
    await _attach_phone(user, phone)
    return {"success": True, "message": "Phone verified", "phone": phone}


async def remove_phone(user_id: str, password: str) -> dict:
    user = await _user_with_password(user_id, password)
    if not user.get("email"):
        # Sans e-mail ni téléphone, plus aucun moyen de se connecter ni de récupérer le compte
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Add an email address before removing your phone",
        )
    await users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$unset": {
                "phone": "",
                "phone_verified_at": "",
                "phone_pending": "",
                "phone_pending_signup": "",
            },
            "$set": {"updated_at": now()},
        },
    )
    return {"success": True, "message": "Phone removed"}
