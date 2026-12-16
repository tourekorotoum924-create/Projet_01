"""Liens « Revoir la méthode pas à pas » du cours de géométrie : exercice ou défi -> tutoriel interactif.

Voir scripts/data/tutorial_links.py. La table complète (course.TUTORIALS) réunit LINKS (steppers des
transformations complexes) et GUIDED_CHAPTERS (exercices guidés de chaque autre chapitre). Appliqués à la
création du cours (course.py) et, pour un cours déjà en base, par `python -m scripts.add_tutorial_links`.
"""

# Titre de la leçon -> {début de l'en-tête de l'exercice : tutoriel}
LINKS: dict[str, dict[str, str]] = {
    "2.3 Exercices corrigés et défis": {
        "EXERCICE 1": "complexes/image",  # rotation de centre O, angle 2π/3 : image de 1
        "EXERCICE 2": "complexes/image",  # rotation de centre Ω(1), angle π/2 : image de 3
        "EXERCICE 3": "complexes/image",  # homothétie de centre Ω(1 + i), rapport −2
        "DÉFI BRONZE": "complexes/nature",  # nature de z′ = 2z
        "DÉFI ARGENT": "complexes/nature",  # nature de z′ = iz + 1 + i
    },
}

# Numéro de chapitre -> exercices guidés (le chapitre 2 est relié aux steppers des transformations)
GUIDED_CHAPTERS: dict[str, str] = {
    "1": "geometrie/produit-scalaire",
    "3": "geometrie/espace",
    "4": "geometrie/barycentres",
    "5": "geometrie/droites-cercles",
    "6": "geometrie/coniques",
    "7": "geometrie/similitudes-indirectes",
}
