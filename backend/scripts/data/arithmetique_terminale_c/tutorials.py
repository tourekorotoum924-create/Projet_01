"""Liens « Revoir la méthode pas à pas » du cours d'arithmétique : exercice ou défi -> tutoriel interactif.

La ligne « Tutoriel : <chemin> » placée avant « —— SOLUTION —— » affiche un bouton qui ouvre
/tutoriels/<chemin> (voir scripts/data/tutorial_links.py). La table complète (course.TUTORIALS) réunit :
  - LINKS : les exercices reliés à la main à un stepper (Bézout, congruences) ;
  - GUIDED_CHAPTERS : tous les autres exercices et défis, vers les exercices guidés de leur chapitre.
Elle sert à la création du cours (course.py) et, dans un cours déjà en base, à
python -m scripts.add_tutorial_links. Données pures, sans dépendance.
"""

# Titre de la leçon -> {début de l'en-tête de l'exercice : stepper}
LINKS: dict[str, dict[str, str]] = {
    "2.4 Exercices corrigés (avec indices)": {
        "EXERCICE 1": "pgcd/bezout",  # PGCD(84, 126) : divisions successives
    },
    "2.5 Défis : Bronze, Argent, Or": {
        "DÉFI OR": "pgcd/bezout",  # fraction irréductible : combinaison de Bézout égale à 1
    },
    "3.4 Exercices corrigés (avec indices)": {
        "EXERCICE 1": "pgcd/bezout",  # 17u + 5v = 1
    },
    "3.5 Défis : Bronze, Argent, Or": {
        "DÉFI BRONZE": "pgcd/bezout",  # 3n + 2 et 5n + 3 premiers entre eux
    },
    "5.4 Exercices corrigés (avec indices)": {
        "EXERCICE 1": "congruence/classmodulo",  # reste de 1 234 567 par 9
        "EXERCICE 2": "congruence/periodicite",  # 13^2025 mod 5
        "EXERCICE 3": "congruence/fermatmethods",  # n^5 − n divisible par 5
    },
    "5.5 Défis : Bronze, Argent, Or": {
        "DÉFI BRONZE": "congruence/periodicite",  # dernier chiffre de 3^2026
        "DÉFI ARGENT": "congruence/modular-equation",  # x ≡ 2 [3], x ≡ 3 [5] -> 3k ≡ 1 [5]
        "DÉFI OR": "congruence/periodicite",  # 7 | 2^(3n+2) + 3
    },
    "6.4 Exercices corrigés (avec indices)": {
        "EXERCICE 1": "pgcd/bezout",  # 7x + 4y = 1
        "EXERCICE 2": "pgcd/bezout",  # 13x + 8y = 100
        "EXERCICE 3": "pgcd/bezout",  # 17x − 5y = 3
    },
    "6.5 Défis : Bronze, Argent, Or": {
        "DÉFI ARGENT": "congruence/eqmodulaire",  # 6x + 9y = 100 : pgcd(6, 9) = 3 ne divise pas 100
    },
}


# Numéro de chapitre -> exercices guidés (le chapitre 5 est entièrement relié aux steppers de congruences,
# le chapitre 8 n'a pas d'exercices)
GUIDED_CHAPTERS: dict[str, str] = {
    "1": "arithmetique/division-euclidienne",
    "2": "arithmetique/pgcd-ppcm",
    "3": "arithmetique/gauss",
    "4": "arithmetique/nombres-premiers",
    "6": "arithmetique/diophantiennes",
    "7": "arithmetique/numeration",
}
