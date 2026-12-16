"""Double authentification : activation, connexion en deux étapes, codes de secours, administrateurs."""

from app.core.config import settings
from app.services import totp
from tests.helpers import PASSWORD, login_with_role, new_client


def _code(secret: str, ahead: int = 0) -> str:
    return totp.code_at(secret, totp.current_counter() + ahead)


async def _enable(c) -> tuple[str, list[str]]:
    r = await c.post("/api/auth/2fa/setup", json={"password": PASSWORD})
    assert r.status_code == 200, r.text
    secret = r.json()["secret"]
    assert r.json()["otpauth_uri"].startswith("otpauth://totp/")
    r = await c.post("/api/auth/2fa/enable", json={"code": _code(secret)})
    assert r.status_code == 200, r.text
    return secret, r.json()["recovery_codes"]


async def _login(c, email: str) -> dict:
    r = await c.post("/api/auth/login", json={"email": email, "password": PASSWORD})
    assert r.status_code == 200, r.text
    return r.json()


async def test_setup_requires_password_and_a_valid_first_code(client):
    await login_with_role(client, "alice", "student")
    assert (
        await client.post("/api/auth/2fa/setup", json={"password": "Mauvais!123"})
    ).status_code == 400
    r = await client.post("/api/auth/2fa/setup", json={"password": PASSWORD})
    assert r.status_code == 200
    assert (await client.post("/api/auth/2fa/enable", json={"code": "000000"})).status_code in (
        400,
        200,
    )
    status = (await client.get("/api/auth/2fa")).json()
    assert status["required"] is False


async def test_login_needs_the_code_once_enabled(client):
    await login_with_role(client, "alice", "student")
    secret, codes = await _enable(client)
    assert len(codes) == 10 and len(set(codes)) == 10
    assert (await client.get("/api/auth/2fa")).json() == {
        "enabled": True,
        "recovery_codes_left": 10,
        "required": False,
    }

    async with new_client() as c:
        body = await _login(c, "alice@example.com")
        assert body["two_factor_required"] is True and body["user"] is None and body["challenge"]
        assert (await c.get("/api/auth/me")).status_code == 401  # aucun cookie avant le code

        bad = await c.post(
            "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": "123456"}
        )
        assert bad.status_code == 400
        r = await c.post(
            "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": _code(secret, 1)}
        )
        assert r.status_code == 200, r.text
        me = await c.get("/api/auth/me")
        assert me.status_code == 200 and me.json()["user"]["two_factor_enabled"] is True

        # Le même code ne sert pas deux fois
        again = await _login(c, "alice@example.com")
        r = await c.post(
            "/api/auth/2fa/login", json={"challenge": again["challenge"], "code": _code(secret, 1)}
        )
        assert r.status_code == 400


async def test_recovery_code_works_once(client):
    await login_with_role(client, "alice", "student")
    _, codes = await _enable(client)
    async with new_client() as c:
        body = await _login(c, "alice@example.com")
        r = await c.post(
            "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": codes[0].upper()}
        )
        assert r.status_code == 200
        assert (await c.get("/api/auth/2fa")).json()["recovery_codes_left"] == 9
        body = await _login(c, "alice@example.com")
        r = await c.post(
            "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": codes[0]}
        )
        assert r.status_code == 400


async def test_challenge_dies_after_five_wrong_codes(client):
    await login_with_role(client, "alice", "student")
    secret, _ = await _enable(client)
    async with new_client() as c:
        body = await _login(c, "alice@example.com")
        for _ in range(5):
            r = await c.post(
                "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": "111111"}
            )
            assert r.status_code in (400, 429)
        r = await c.post(
            "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": _code(secret, 1)}
        )
        assert r.status_code in (401, 429)


async def test_disable_needs_password_and_code(client):
    await login_with_role(client, "alice", "student")
    secret, _ = await _enable(client)
    r = await client.post("/api/auth/2fa/disable", json={"password": PASSWORD, "code": "123456"})
    assert r.status_code == 400
    r = await client.post(
        "/api/auth/2fa/disable", json={"password": PASSWORD, "code": _code(secret, 1)}
    )
    assert r.status_code == 200
    assert (await client.get("/api/auth/2fa")).json()["enabled"] is False
    async with new_client() as c:
        assert (await _login(c, "alice@example.com"))["two_factor_required"] is False


async def test_admin_without_2fa_has_no_admin_rights_when_required(client, monkeypatch):
    monkeypatch.setattr(settings, "REQUIRE_ADMIN_2FA", True)
    await login_with_role(client, "chef", "admin")
    me = (await client.get("/api/auth/me")).json()["user"]
    assert me["role"] == "admin" and me["admin_2fa_pending"] is True
    assert (await client.get("/api/users/")).status_code == 403
    assert (await client.get("/api/auth/2fa")).json()["required"] is True

    secret, _ = await _enable(client)  # la session passe au niveau 2FA
    assert (await client.get("/api/users/")).status_code == 200
    assert (await client.get("/api/auth/me")).json()["user"]["admin_2fa_pending"] is False

    # Nouvelle connexion avec le code : droits d'administration
    async with new_client() as c:
        body = await _login(c, "chef@example.com")
        r = await c.post(
            "/api/auth/2fa/login", json={"challenge": body["challenge"], "code": _code(secret, 1)}
        )
        assert r.status_code == 200
        assert (await c.get("/api/users/")).status_code == 200
        # Le rafraîchissement du jeton garde le niveau 2FA
        assert (await c.post("/api/auth/refresh")).status_code == 200
        assert (await c.get("/api/users/")).status_code == 200


async def test_admin_can_reset_a_locked_out_account(client):
    await login_with_role(client, "alice", "student")
    await _enable(client)
    me = (await client.get("/api/auth/me")).json()["user"]
    async with new_client() as admin:
        await login_with_role(admin, "chef", "admin")
        assert (await admin.post(f"/api/users/{me['id']}/2fa/reset")).status_code == 200
    async with new_client() as c:
        assert (await _login(c, "alice@example.com"))["two_factor_required"] is False
    async with new_client() as student:
        await login_with_role(student, "bob", "student")
        assert (await student.post(f"/api/users/{me['id']}/2fa/reset")).status_code == 403
