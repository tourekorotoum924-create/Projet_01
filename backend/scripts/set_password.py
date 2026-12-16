"""
Définit un nouveau mot de passe pour un compte existant (mot de passe oublié sans e-mail configuré,
premier administrateur bloqué...).

    python -m scripts.set_password <email>
    docker compose exec api python -m scripts.set_password admin@exemple.com

Le mot de passe est saisi sans affichage (ou lu dans NEW_PASSWORD). Les sessions du compte sont fermées.
"""

import asyncio
import getpass
import os
import sys

from app.core.database import close_database, users_collection
from app.core.redis import close_redis
from app.core.security import hash_password, reset_failed_login, revoke_user_sessions
from app.schemas.auth import validate_password_strength
from app.services.common import now


async def main(email: str) -> int:
    password = os.environ.get("NEW_PASSWORD") or getpass.getpass("Nouveau mot de passe : ")
    try:
        validate_password_strength(password)
    except ValueError as exc:
        print(f"Mot de passe refusé : {exc}")
        return 1

    email = email.strip().lower()
    try:
        user = await users_collection.find_one({"email": email})
        if not user:
            print("Aucun compte avec cet e-mail.")
            return 1

        await users_collection.update_one(
            {"_id": user["_id"]},
            {"$set": {"password": hash_password(password), "updated_at": now()}},
        )
        await revoke_user_sessions(str(user["_id"]))
        await reset_failed_login(email)  # débloque un compte verrouillé par des échecs
        print(f"Mot de passe de {email} mis à jour. Les anciennes sessions sont fermées.")
        return 0
    finally:
        await close_redis()
        await close_database()


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage : python -m scripts.set_password <email>")
        sys.exit(2)
    sys.exit(asyncio.run(main(sys.argv[1])))
