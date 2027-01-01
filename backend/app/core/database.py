"""
MongoDB avec le driver PyMongo Async (remplace Motor, déprécié).
Les noms exportés (client, db, *_collection) sont inchangés : les services
qui les importent n'ont pas à bouger.
"""

from pymongo import ASCENDING, AsyncMongoClient

from app.core.config import settings

client = AsyncMongoClient(
    settings.MONGO_URI,
    maxPoolSize=settings.MONGO_MAX_POOL_SIZE,
    serverSelectionTimeoutMS=settings.MONGO_TIMEOUT_MS,
    tz_aware=True,  # dates relues en UTC avec fuseau : comparables à datetime.now(timezone.utc)
)

db = client[settings.DATABASE_NAME]
database = db  # alias conservé

users_collection = db["users"]
courses_collection = db["courses"]
modules_collection = db["modules"]
lessons_collection = db["lessons"]
lesson_progress_collection = db["lesson_progress"]
enrollments_collection = db["enrollments"]
quizzes_collection = db["quizzes"]
questions_collection = db["questions"]
quiz_attempts_collection = db["quiz_attempts"]
certificates_collection = db["certificates"]
payments_collection = db["payments"]
subscriptions_collection = db["subscriptions"]
xp_events_collection = db["xp_events"]
user_badges_collection = db["user_badges"]
site_settings_collection = db["site_settings"]
ads_collection = db["ads"]
blog_posts_collection = db["blog_posts"]
testimonials_collection = db["testimonials"]
contact_messages_collection = db["contact_messages"]
drafts_collection = db["drafts"]  # brouillons des élèves
classrooms_collection = db["classrooms"]
classroom_members_collection = db["classroom_members"]  # une ligne par (classe, élève)
# Un parent par élève (bilan du dimanche) ; parcours de remédiation : un par (élève, chapitre)
parent_contacts_collection = db["parent_contacts"]
remediation_collection = db["remediation_progress"]
# Exercices guidés : une ligne par (élève, chapitre, exercice), étapes faites et réponses montrées
guided_progress_collection = db["guided_progress"]
bac_exams_collection = db["bac_exams"]
# Tirage au hasard des questions d'une tentative de quiz : un par (élève, quiz)
quiz_draws_collection = db["quiz_draws"]
organizations_collection = db["organizations"]  # écoles sous licence
licence_requests_collection = db["licence_requests"]  # demandes de licence (page Tarifs)
simulated_payments_collection = db["simulated_payments"]  # CinetPay simulé (développement)


async def ping_database():
    """Vérifie la connexion MongoDB."""
    return await db.command("ping")


async def _unique_partial_index(collection, field: str) -> None:
    """Index unique qui ne porte que sur les documents où `field` est une chaîne.
    Remplace l'ancien index unique complet (l'e-mail était obligatoire) si besoin."""
    name = f"{field}_1"
    existing = (await collection.index_information()).get(name)
    if existing and not existing.get("partialFilterExpression"):
        await collection.drop_index(name)
    await collection.create_index(
        field, name=name, unique=True, partialFilterExpression={field: {"$type": "string"}}
    )


async def ensure_indexes() -> None:
    """
    Crée les index au démarrage (idempotent).
    Les index UNIQUE échouent s'il existe déjà des doublons : teste d'abord
    sur une copie des données.
    """
    # Utilisateurs : e-mail, téléphone (vérifié) et nom d'utilisateur uniques.
    # E-mail et téléphone sont facultatifs : index « partiels », qui ignorent les comptes sans la valeur.
    await _unique_partial_index(users_collection, "email")
    await _unique_partial_index(users_collection, "phone")
    await users_collection.create_index("phone_pending")
    await users_collection.create_index("username", unique=True)

    # Catalogue
    await courses_collection.create_index("instructor_id")
    await courses_collection.create_index([("active", ASCENDING), ("category", ASCENDING)])
    await modules_collection.create_index([("course_id", ASCENDING), ("order", ASCENDING)])
    await lessons_collection.create_index("module_id")

    # Une seule inscription par couple (utilisateur, cours)
    await enrollments_collection.create_index(
        [("user_id", ASCENDING), ("course_id", ASCENDING)], unique=True
    )
    await enrollments_collection.create_index("course_id")

    # Progression : une ligne par (inscription, leçon). Adapte les noms de champs.
    await lesson_progress_collection.create_index(
        [("enrollment_id", ASCENDING), ("lesson_id", ASCENDING)], unique=True
    )

    # Évaluations
    await quizzes_collection.create_index("lesson_id")
    await questions_collection.create_index([("quiz_id", ASCENDING), ("order", ASCENDING)])
    await quiz_attempts_collection.create_index([("user_id", ASCENDING), ("quiz_id", ASCENDING)])

    # Brouillons : un seul brouillon en cours par (élève, question), une copie figée par tentative
    await drafts_collection.create_index(
        [("user_id", ASCENDING), ("question_id", ASCENDING), ("attempt_id", ASCENDING)], unique=True
    )
    await drafts_collection.create_index([("quiz_id", ASCENDING), ("user_id", ASCENDING)])

    # Classes : code d'invitation unique ; un élève n'est membre qu'une fois d'une classe
    await classrooms_collection.create_index("join_code", unique=True)
    await classrooms_collection.create_index("teacher_id")
    await classroom_members_collection.create_index(
        [("classroom_id", ASCENDING), ("user_id", ASCENDING)], unique=True
    )
    await classroom_members_collection.create_index("user_id")
    await lesson_progress_collection.create_index(
        [("user_id", ASCENDING), ("course_id", ASCENDING)]
    )

    # Remédiation : une progression par (élève, chapitre)
    await remediation_collection.create_index(
        [("user_id", ASCENDING), ("chapter_id", ASCENDING)], unique=True
    )
    await quiz_draws_collection.create_index(
        [("user_id", ASCENDING), ("quiz_id", ASCENDING)], unique=True
    )
    await guided_progress_collection.create_index(
        [("user_id", ASCENDING), ("path", ASCENDING), ("problem_id", ASCENDING)], unique=True
    )
    # Sujets de bac : copies d'examen d'un élève, par sujet
    await bac_exams_collection.create_index([("user_id", ASCENDING), ("subject_id", ASCENDING)])
    await courses_collection.create_index("product", sparse=True)

    # Parents : un contact par élève ; le jeton des liens SMS est unique
    await parent_contacts_collection.create_index("user_id", unique=True)
    await parent_contacts_collection.create_index("token", unique=True)
    await parent_contacts_collection.create_index("status")

    # Écoles : membres retrouvés par établissement
    await users_collection.create_index("organization_id")
    await classrooms_collection.create_index("organization_id")

    # Certificats et paiements
    await certificates_collection.create_index("certificate_number", unique=True)
    await certificates_collection.create_index(
        [("user_id", ASCENDING), ("course_id", ASCENDING)], unique=True
    )
    await payments_collection.create_index("transaction_id", unique=True)
    await payments_collection.create_index("user_id")
    # Une référence de transaction mobile ne sert qu'une fois (uniquement quand elle est renseignée)
    await payments_collection.create_index(
        "reference", unique=True, partialFilterExpression={"reference": {"$type": "string"}}
    )
    await subscriptions_collection.create_index("user_id", unique=True)

    # Gamification : un seul gain par (utilisateur, type, objet) ; un badge une seule fois
    await xp_events_collection.create_index(
        [("user_id", ASCENDING), ("kind", ASCENDING), ("ref_id", ASCENDING)], unique=True
    )
    await xp_events_collection.create_index("created_at")
    await user_badges_collection.create_index(
        [("user_id", ASCENDING), ("badge", ASCENDING)], unique=True
    )

    # Site vitrine
    await blog_posts_collection.create_index("slug", unique=True)
    await blog_posts_collection.create_index(
        [("published", ASCENDING), ("published_at", ASCENDING)]
    )
    await testimonials_collection.create_index("approved")
    await testimonials_collection.create_index(
        "user_id", unique=True, partialFilterExpression={"user_id": {"$type": "string"}}
    )
    await ads_collection.create_index([("placement", ASCENDING), ("active", ASCENDING)])
    await contact_messages_collection.create_index("created_at")


async def close_database() -> None:
    await client.close()
