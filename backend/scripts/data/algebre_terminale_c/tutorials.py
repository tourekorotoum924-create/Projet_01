"""Liens « Revoir la méthode pas à pas » du cours d'algèbre : chaque exercice ou défi -> son exercice guidé.

Voir scripts/data/tutorial_links.py. Appliqués à la création du cours (course.py) et, pour un cours déjà
en base, par `python -m scripts.add_tutorial_links`.
"""

# Numéro de chapitre -> exercices guidés du chapitre (frontend/src/features/tutorials/Guided)
GUIDED_CHAPTERS: dict[str, str] = {
    "1": "algebre/second-degre",
    "2": "algebre/complexes-algebrique",
    "3": "algebre/complexes-exponentielle",
    "4": "algebre/suites",
    "5": "algebre/matrices",
    "6": "algebre/statistiques",
    "7": "algebre/variables-aleatoires",
    "8": "algebre/matrices-3x3",
    "9": "algebre/lois-continues",
}
