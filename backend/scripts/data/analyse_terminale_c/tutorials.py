"""Liens « Revoir la méthode pas à pas » du cours d'analyse : chaque exercice ou défi -> son exercice guidé.

Voir scripts/data/tutorial_links.py. Appliqués à la création du cours (course.py) et, pour un cours déjà
en base, par `python -m scripts.add_tutorial_links`.
"""

# Numéro de chapitre -> exercices guidés du chapitre (frontend/src/features/tutorials/Guided)
GUIDED_CHAPTERS: dict[str, str] = {
    "1": "analyse/limites",
    "2": "analyse/derivation",
    "3": "analyse/ln-exp",
    "4": "analyse/integration",
    "5": "analyse/equations-differentielles",
    "6": "analyse/etude-fonctions",
}
