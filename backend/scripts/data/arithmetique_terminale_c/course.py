"""Cours « Arithmétique dans ℤ : Terminale C » : données pures (aucune dépendance)."""

from scripts.data.arithmetique_terminale_c.chapitre1 import CHAPITRE as C1
from scripts.data.arithmetique_terminale_c.chapitre2 import CHAPITRE as C2
from scripts.data.arithmetique_terminale_c.chapitre3 import CHAPITRE as C3
from scripts.data.arithmetique_terminale_c.chapitre4 import CHAPITRE as C4
from scripts.data.arithmetique_terminale_c.chapitre5 import CHAPITRE as C5
from scripts.data.arithmetique_terminale_c.chapitre6 import CHAPITRE as C6
from scripts.data.arithmetique_terminale_c.chapitre7 import CHAPITRE as C7
from scripts.data.arithmetique_terminale_c.chapitre8 import CHAPITRE as C8
from scripts.data.arithmetique_terminale_c.tutorials import GUIDED_CHAPTERS, LINKS
from scripts.data.common import number_problems
from scripts.data.tutorial_links import apply_tutorials, with_guided
from scripts.data.tutorial_links import problems as tutorial_problems

MODULES = [C1, C2, C3, C4, C5, C6, C7, C8]

# Boutons « Revoir la méthode pas à pas » : steppers choisis à la main, sinon exercices guidés du chapitre
TUTORIALS = with_guided(MODULES, LINKS, GUIDED_CHAPTERS)
apply_tutorials(MODULES, TUTORIALS)

TOTAL_MINUTES = sum(lesson["duration"] for module in MODULES for lesson in module["lessons"])
HOURS = round(TOTAL_MINUTES / 60)

COURSE = {
    "title": "Arithmétique dans ℤ : Terminale C",
    "category": "Mathématiques",
    "price": 0,
    "description": f"""Niveau : avancé (classe de Terminale C)
Durée estimée : environ {HOURS} heures, avec les exercices

Objectifs pédagogiques
• Maîtriser la divisibilité et la division euclidienne dans ℤ.
• Calculer des PGCD et des PPCM, et utiliser les théorèmes de Bézout et de Gauss.
• Raisonner avec les nombres premiers et la décomposition en facteurs premiers.
• Utiliser les congruences pour calculer des restes et démontrer des divisibilités.
• Résoudre les équations diophantiennes ax + by = c.
• Écrire et convertir des entiers dans une base quelconque.

Prérequis : calcul algébrique, équations du premier degré, raisonnement par disjonction de cas.

Chaque chapitre contient : leçons, exemples résolus pas à pas, exercices corrigés avec indices, défis de difficulté croissante (Bronze, Argent, Or) et un quiz auto-corrigé. Le cours se termine par une étude de cas et un examen final (seuil de réussite : 70 %). Une attestation est délivrée quand tous les chapitres sont terminés et tous les quiz réussis.""",
}


def validate() -> list[str]:
    """Contrôle la structure du cours ; renvoie la liste des problèmes (vide si tout va bien)."""
    problems: list[str] = []
    titles: set[str] = set()

    for number, module in enumerate(MODULES, start=1):
        where = f"chapitre {number}"
        if len(module["lessons"]) < 3:
            problems.append(f"{where} : au moins 3 leçons attendues")

        for lesson in module["lessons"]:
            title = lesson["title"]
            if title in titles:
                problems.append(f"titre de leçon en double : {title}")
            titles.add(title)
            if not lesson["content"].strip():
                problems.append(f"{title} : contenu vide")
            if lesson["duration"] <= 0:
                problems.append(f"{title} : durée invalide")
            if "TODO" in lesson["content"]:
                problems.append(f"{title} : TODO oublié")

        quiz = module["quiz"]
        if len(quiz["questions"]) < 4:
            problems.append(f"{where} : au moins 4 questions de quiz attendues")
        if not 0 <= quiz["passing_score"] <= 100:
            problems.append(f"{quiz['title']} : seuil invalide")
        if quiz["max_attempts"] < 1:
            problems.append(f"{quiz['title']} : tentatives invalides")
        if quiz["time_limit"] is not None and quiz["time_limit"] < 1:
            problems.append(f"{quiz['title']} : durée invalide")

        for q in quiz["questions"]:
            if q.get("kind") == "number":
                # Réponse numérique : pas de choix, une valeur que le correcteur sait lire
                problems.extend(number_problems(quiz["title"], q))
                continue
            options = q["options"]
            if len(options) < 2 or len(set(options)) != len(options):
                problems.append(f"{quiz['title']} : options invalides pour « {q['question']} »")
            if q["answer"] not in options:
                problems.append(f"{quiz['title']} : la bonne réponse n'est pas parmi les choix de « {q['question']} »")
            if not q.get("explanation", "").strip():
                problems.append(f"{quiz['title']} : explication manquante pour « {q['question']} »")

    problems.extend(
        tutorial_problems([lesson for module in MODULES for lesson in module["lessons"]], TUTORIALS)
    )
    return problems
