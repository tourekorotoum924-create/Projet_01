"""
Règles de gamification : fonctions pures, sans base de données (donc testables seules).
Le serveur est la seule source de vérité : le navigateur n'envoie jamais de points.
"""

from dataclasses import dataclass
from datetime import UTC, datetime, timedelta

# Points (kind -> points). Un « chapitre » est un module du cours.
XP_POINTS = {
    "lesson": 10,
    "quiz": 20,
    "module": 100,
    "course": 0,  # pas de points : sert aux badges
}

# (seuil d'XP, nom) : du plus bas au plus haut
LEVELS = [
    (0, "Débutant"),
    (100, "Apprenti"),
    (300, "Initié"),
    (700, "Confirmé"),
    (1500, "Expert"),
    (3000, "Maître"),
]


@dataclass(frozen=True)
class Stats:
    xp: int = 0
    lessons: int = 0
    quizzes: int = 0
    perfect_quizzes: int = 0
    modules: int = 0
    courses: int = 0
    active_days: int = 0


@dataclass(frozen=True)
class BadgeDef:
    code: str
    name: str
    description: str
    threshold: int
    field: str  # champ de Stats comparé au seuil


BADGES = [
    BadgeDef("premier_pas", "Premier Pas", "Terminer sa première leçon", 1, "lessons"),
    BadgeDef("expert_equations", "Expert des Équations", "Réussir 10 quiz", 10, "quizzes"),
    BadgeDef("maitre_algebre", "Maître de l'Algèbre", "Terminer un cours en entier", 1, "courses"),
    BadgeDef("champion_defis", "Champion des Défis", "Réussir 3 quiz avec 100 %", 3, "perfect_quizzes"),
    BadgeDef("perseverant", "Persévérant", "Être actif 7 jours différents", 7, "active_days"),
    BadgeDef("mathematicien", "Mathématicien Confirmé", "Atteindre 1 500 XP", 1500, "xp"),
]
BADGE_BY_CODE = {b.code: b for b in BADGES}


def level_for(xp: int) -> dict:
    """Niveau, nom, seuils courant et suivant (None au niveau maximal)."""
    index = 0
    for i, (floor, _) in enumerate(LEVELS):
        if xp >= floor:
            index = i
    floor, name = LEVELS[index]
    next_xp = LEVELS[index + 1][0] if index + 1 < len(LEVELS) else None
    return {"index": index + 1, "name": name, "xp_floor": floor, "next_xp": next_xp}


def earned_badges(stats: Stats) -> list[str]:
    return [b.code for b in BADGES if getattr(stats, b.field) >= b.threshold]


def period_start(period: str, ref: datetime | None = None) -> datetime | None:
    """Début de la période (UTC) : semaine ISO (lundi), mois civil, ou None pour le général."""
    ref = (ref or datetime.now(UTC)).astimezone(UTC)
    midnight = ref.replace(hour=0, minute=0, second=0, microsecond=0)
    if period == "week":
        return midnight - timedelta(days=midnight.weekday())
    if period == "month":
        return midnight.replace(day=1)
    if period == "all":
        return None
    raise ValueError(f"Période inconnue : {period}")
