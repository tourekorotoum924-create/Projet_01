"""Double authentification (2FA) : activation, désactivation, codes de secours, connexion en deux étapes."""

from fastapi import APIRouter, Depends, Response

from app.core.permissions import require_admin
from app.core.rate_limit import rate_limit
from app.core.security import delete_session, get_current_user_payload, revoke_user_sessions
from app.routes.auth import _set_auth_cookies
from app.schemas.auth import (
    LoginResponseSchema,
    MessageResponseSchema,
    RecoveryCodesSchema,
    TwoFactorCodeSchema,
    TwoFactorDisableSchema,
    TwoFactorLoginSchema,
    TwoFactorSetupResponseSchema,
    TwoFactorSetupSchema,
    TwoFactorStatusSchema,
)
from app.services import two_factor_service as svc
from app.services.auth_service import login_second_step, open_session

router = APIRouter(tags=["Two-factor authentication"])

_code_limit = [Depends(rate_limit("2fa", 20, 900))]


async def _replace_session(response: Response, payload: dict, user: dict, mfa: bool) -> None:
    """Nouvelle session au niveau d'authentification à jour ; l'ancienne est fermée."""
    tokens = await open_session(user, mfa=mfa)
    if payload.get("sid"):
        await delete_session(payload["sid"])
    _set_auth_cookies(response, tokens["access_token"], tokens["refresh_token"])


# Deuxième étape de la connexion (pas de session à ce stade : le jeton « challenge » suffit)
@router.post("/auth/2fa/login", response_model=LoginResponseSchema, dependencies=_code_limit)
async def login_with_code(data: TwoFactorLoginSchema, response: Response):
    result = await login_second_step(data.challenge, data.code)
    tokens = result["tokens"]
    _set_auth_cookies(response, tokens["access_token"], tokens["refresh_token"])
    return result


@router.get("/auth/2fa", response_model=TwoFactorStatusSchema)
async def status(payload: dict = Depends(get_current_user_payload)):
    return svc.status_of(await svc._user(payload["sub"]))


@router.post(
    "/auth/2fa/setup", response_model=TwoFactorSetupResponseSchema, dependencies=_code_limit
)
async def setup(data: TwoFactorSetupSchema, payload: dict = Depends(get_current_user_payload)):
    return await svc.start_setup(payload["sub"], data.password)


@router.post("/auth/2fa/enable", response_model=RecoveryCodesSchema, dependencies=_code_limit)
async def enable(
    data: TwoFactorCodeSchema, response: Response, payload: dict = Depends(get_current_user_payload)
):
    user, codes = await svc.enable(payload["sub"], data.code)
    # Le code vient d'être donné : la session passe au niveau « 2FA » (droits d'administration rendus)
    await _replace_session(response, payload, user, mfa=True)
    return {"recovery_codes": codes}


@router.post("/auth/2fa/disable", response_model=MessageResponseSchema, dependencies=_code_limit)
async def disable(
    data: TwoFactorDisableSchema,
    response: Response,
    payload: dict = Depends(get_current_user_payload),
):
    user = await svc.disable(payload["sub"], data.password, data.code)
    await _replace_session(response, payload, user, mfa=False)
    return {"success": True, "message": "Two-factor disabled"}


@router.post(
    "/auth/2fa/recovery-codes", response_model=RecoveryCodesSchema, dependencies=_code_limit
)
async def new_recovery_codes(
    data: TwoFactorCodeSchema, payload: dict = Depends(get_current_user_payload)
):
    return {"recovery_codes": await svc.regenerate_recovery_codes(payload["sub"], data.code)}


# Administration : compte bloqué (téléphone et codes de secours perdus)
@router.post(
    "/users/{user_id}/2fa/reset",
    response_model=MessageResponseSchema,
    dependencies=[Depends(require_admin)],
)
async def admin_reset(user_id: str):
    await svc.admin_reset(user_id)
    await revoke_user_sessions(user_id)  # la personne se reconnecte, puis réactive la 2FA
    return {"success": True, "message": "Two-factor reset"}
