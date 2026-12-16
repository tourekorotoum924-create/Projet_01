"""
Change le rôle d'un compte existant (démarrage, dépannage).

    python -m scripts.set_role <email> <student|instructor|admin>
    docker compose exec api python -m scripts.set_role marie@exemple.com instructor

Le compte doit déjà exister (inscription normale). Ses sessions sont fermées : la personne se reconnecte
et le nouveau rôle s'applique. En fonctionnement normal, un administrateur change les rôles depuis la
page « Utilisateurs » de l'interface.
"""

import asyncio
import sys

from app.core.database import close_database, users_collection
from app.core.redis import close_redis
from app.core.security import revoke_user_sessions
from app.services.common import now

ROLES = {"student", "instructor", "admin"}


async def main(email: str, role: str) -> int:
    if role not in ROLES:
        print(f"Rôle inconnu : {role}. Choisis parmi : {', '.join(sorted(ROLES))}.")
        return 2

    try:
        user = await users_collection.find_one({"email": email.strip().lower()})
        if not user:
            print("Aucun compte avec cet e-mail : la personne doit d'abord s'inscrire.")
            return 1

        await users_collection.update_one(
            {"_id": user["_id"]},
            {"$set": {"role": role, "roles": [role], "updated_at": now()}},
        )
        await revoke_user_sessions(str(user["_id"]))
        print(f"{user['email']} a maintenant le rôle « {role} » (ancien rôle : {user.get('role', 'student')}).")
        print("La personne doit se reconnecter pour que le changement s'applique.")
        return 0
    finally:
        await close_redis()
        await close_database()


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage : python -m scripts.set_role <email> <student|instructor|admin>")
        sys.exit(2)
    sys.exit(asyncio.run(main(sys.argv[1], sys.argv[2])))
