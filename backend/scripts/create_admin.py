"""
Crée le premier administrateur (l'inscription publique ne crée que des étudiants).

    docker compose exec api python -m scripts.create_admin admin@exemple.com admin
Le mot de passe est demandé en saisie masquée (ou lu dans ADMIN_PASSWORD).
"""

import asyncio
import getpass
import os
import sys
from datetime import UTC, datetime

from pymongo.errors import DuplicateKeyError

from app.core.database import close_database, ensure_indexes, users_collection
from app.core.security import hash_password
from app.schemas.auth import validate_password_strength


async def main(email: str, username: str) -> int:
    password = os.environ.get("ADMIN_PASSWORD") or getpass.getpass("Mot de passe : ")
    try:
        validate_password_strength(password)
    except ValueError as exc:
        print(f"Mot de passe refusé : {exc}")
        return 1

    await ensure_indexes()
    try:
        await users_collection.insert_one(
            {
                "username": username,
                "email": email.strip().lower(),
                "password": hash_password(password),
                "role": "admin",
                "roles": ["admin"],
                "active": True,
                "is_verified": True,
                "created_at": datetime.now(UTC),
                "updated_at": None,
            }
        )
    except DuplicateKeyError as exc:
        pattern = (exc.details or {}).get("keyPattern", {})
        which = "Ce nom d'utilisateur" if "username" in pattern else "Cet e-mail"
        print(f"{which} est déjà utilisé.")
        if "username" in pattern:
            print("Relance avec un autre nom : python -m scripts.create_admin <email> <autre_nom>")
        else:
            print("Le compte existe : connecte-toi avec son mot de passe, ou lance")
            print(f"  python -m scripts.set_role {email} admin       (le rend administrateur)")
            print(f"  python -m scripts.set_password {email}         (si tu as oublié le mot de passe)")
        return 1
    finally:
        await close_database()

    print(f"Administrateur {email} créé.")
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage : python -m scripts.create_admin <email> <username>")
        sys.exit(2)
    sys.exit(asyncio.run(main(sys.argv[1], sys.argv[2])))
