"""
Rappels de fin d'abonnement (SMS si numéro vérifié, sinon e-mail), une fois par échéance.

    python -m scripts.send_renewal_reminders --dry-run    # affiche sans envoyer
    python -m scripts.send_renewal_reminders

À planifier chaque jour (Render : Cron Job « 0 9 * * * »). Sans risque à relancer.
"""

import argparse
import asyncio
import sys

from app.core.database import close_database
from app.core.redis import close_redis
from app.services.renewal_service import send_renewal_reminders


async def main(dry_run: bool) -> int:
    try:
        r = await send_renewal_reminders(dry_run=dry_run)
        print(f"Rappels d'abonnement : {r['sent']} envoyés, {r['failed']} échecs")
        return 0
    finally:
        await close_redis()
        await close_database()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Rappels de fin d'abonnement")
    parser.add_argument("--dry-run", action="store_true")
    sys.exit(asyncio.run(main(parser.parse_args().dry_run)))
