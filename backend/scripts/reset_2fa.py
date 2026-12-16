"""
Désactive la double authentification (2FA) d'un compte : téléphone ET codes de secours perdus.

    python -m scripts.reset_2fa <email>
    docker compose exec api python -m scripts.reset_2fa admin@exemple.com

À réserver au dépannage (par exemple le seul administrateur bloqué) : en temps normal, un autre
administrateur le fait depuis l'API (POST /api/users/<id>/2fa/reset). Les sessions du compte sont
fermées ; la personne se reconnecte avec son mot de passe, puis réactive la 2FA.
"""

import asyncio
import sys

from app.core.database import close_database, users_collection
from app.core.redis import close_redis
from app.core.security import revoke_user_sessions
from app.services.two_factor_service import admin_reset


async def main(email: str) -> int:
    try:
        user = await users_collection.find_one({"email": email.strip().lower()})
        if not user:
            print("Aucun compte avec cet e-mail.")
            return 1
        if not user.get("totp_enabled"):
            print(f"{user['email']} n'a pas de double authentification active : rien à faire.")
            return 0
        await admin_reset(str(user["_id"]))
        await revoke_user_sessions(str(user["_id"]))
        print(f"Double authentification désactivée pour {user['email']}. Sessions fermées.")
        print(
            "La personne se reconnecte avec son mot de passe et réactive la 2FA (page « Sécurité »)."
        )
        return 0
    finally:
        await close_redis()
        await close_database()


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage : python -m scripts.reset_2fa <email>")
        sys.exit(2)
    sys.exit(asyncio.run(main(sys.argv[1])))
