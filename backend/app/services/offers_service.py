"""Les trois formules de la page Tarifs, et les demandes de licence des établissements.

- Pass Bac : l'achat de la banque de sujets de bac (un cours du catalogue, product = "bac_bank") ;
  prix réglé dans l'Espace formateur, comme tout cours.
- Abonnement : SUBSCRIPTION_PRICE pour SUBSCRIPTION_PERIOD_DAYS jours (subscription_service).
- Licence d'école : LICENCE_PRICE_PER_STUDENT par élève et par an, au moins LICENCE_MIN_SEATS places.
  L'établissement dépose une demande ; l'administration la traite puis crée l'école (page Écoles).

Une formule dont le prix vaut 0 (ou une banque non publiée) est marquée indisponible : la page ne la propose pas.
"""

from app.core.config import settings
from app.core.database import licence_requests_collection
from app.services import site_service
from app.services.bac_service import bank_course, subject_count
from app.services.common import now, serialize, to_list
from app.services.email_service import fire_and_forget, send_email
from app.services.subscription_service import subscriptions_enabled


def licence_quote(students: int) -> dict:
    """Devis annuel : le nombre de places facturées ne descend pas sous le minimum."""
    seats = max(int(students), settings.LICENCE_MIN_SEATS)
    return {"seats": seats, "total": seats * settings.LICENCE_PRICE_PER_STUDENT}


async def get_offers() -> dict:
    course = await bank_course()
    return {
        "currency": settings.PAYMENT_CURRENCY,
        "pass_bac": {
            "available": bool(course and course.get("price", 0) > 0),
            "course_id": str(course["_id"]) if course else None,
            "price": course.get("price", 0) if course else 0,
            "subjects": subject_count(),
        },
        "subscription": {
            "available": subscriptions_enabled(),
            "price": settings.SUBSCRIPTION_PRICE,
            "period_days": settings.SUBSCRIPTION_PERIOD_DAYS,
        },
        "licence": {
            "available": settings.LICENCE_PRICE_PER_STUDENT > 0,
            "price_per_student": settings.LICENCE_PRICE_PER_STUDENT,
            "min_seats": settings.LICENCE_MIN_SEATS,
        },
    }


async def save_licence_request(data: dict) -> dict | None:
    """Enregistre la demande avec son devis. Un robot (champ piège rempli) reçoit un succès factice."""
    if data.get("website"):
        return None
    quote = licence_quote(data["students"])
    doc = {
        **{k: data.get(k) for k in ("school", "city", "contact_name", "phone", "email", "students", "message")},
        **quote,
        "price_per_student": settings.LICENCE_PRICE_PER_STUDENT,
        "status": "new",
        "created_at": now(),
    }
    await licence_requests_collection.insert_one(doc)

    target = settings.CONTACT_NOTIFY_EMAIL or (await site_service.get_settings()).get("contact_email")
    if target:
        fire_and_forget(
            send_email(
                target,
                f"[Licence] {doc['school']} ({doc['students']} élèves)",
                f"Établissement : {doc['school']} {doc['city'] or ''}\n"
                f"Contact : {doc['contact_name']}, {doc['phone']} {doc['email'] or ''}\n"
                f"Élèves : {doc['students']} ; places facturées : {quote['seats']} ; "
                f"devis : {quote['total']:.0f} {settings.PAYMENT_CURRENCY} par an\n\n{doc['message']}",
            )
        )
    return quote


async def list_licence_requests() -> list[dict]:
    cursor = licence_requests_collection.find({}).sort([("created_at", -1)])
    return [serialize(d) for d in await to_list(cursor)]


async def set_licence_request_status(request_id: str, status: str) -> dict:
    return await site_service._update(
        licence_requests_collection, request_id, {"status": status}, "Licence request"
    )


async def delete_licence_request(request_id: str) -> None:
    await site_service._delete(licence_requests_collection, request_id, "Licence request")
