"""
Bilan de la semaine : SMS aux parents qui ont accepté, e-mail aux enseignants pour chaque classe.

    python -m scripts.send_weekly_reports --dry-run        # affiche les messages, n'envoie rien
    python -m scripts.send_weekly_reports                  # envoie
    python -m scripts.send_weekly_reports --only parents   # ou --only teachers
    docker compose exec api python -m scripts.send_weekly_reports

À planifier chaque dimanche soir (Render : Cron Job « 0 18 * * 0 », heure UTC = heure du Mali).
Sans risque à relancer : un destinataire servi depuis moins de 6 jours est sauté (sauf --force).
"""

import argparse
import asyncio
import sys

from app.core.database import close_database
from app.core.redis import close_redis
from app.services.weekly_report_service import send_parent_reports, send_teacher_reports


async def main(args: argparse.Namespace) -> int:
    try:
        if args.only in (None, "parents"):
            r = await send_parent_reports(dry_run=args.dry_run, force=args.force, limit=args.limit)
            print(f"Parents : {r['sent']} SMS, {r['skipped']} sautés, {r['failed']} échecs")
        if args.only in (None, "teachers"):
            r = await send_teacher_reports(dry_run=args.dry_run, force=args.force)
            print(f"Enseignants : {r['sent']} e-mails, {r['skipped']} sautés, {r['failed']} échecs")
        return 0
    finally:
        await close_redis()
        await close_database()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Envoie les bilans de la semaine")
    parser.add_argument("--dry-run", action="store_true", help="affiche sans envoyer")
    parser.add_argument(
        "--force", action="store_true", help="renvoie même si déjà envoyé cette semaine"
    )
    parser.add_argument("--only", choices=["parents", "teachers"])
    parser.add_argument("--limit", type=int, default=1000, help="nombre maximal de SMS")
    sys.exit(asyncio.run(main(parser.parse_args())))
