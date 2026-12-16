"""Liens « Revoir la méthode pas à pas » : exercice ou défi -> tutoriel interactif (/tutoriels/<chemin>).

Dans le contenu d'une leçon, la ligne « Tutoriel : <chemin> » placée avant « —— SOLUTION —— » affiche un
bouton qui ouvre le tutoriel ; « Tutoriel : <chemin>?ex=ex2 » ouvre directement l'exercice ex2 d'un chapitre
d'exercices guidés. Chaque cours déclare :
  - ses liens choisis à la main vers un stepper : {titre de leçon: {début d'en-tête: chemin}} ;
  - ses chapitres d'exercices guidés : {numéro de chapitre: chemin}. Tous les autres exercices et défis du
    chapitre y renvoient alors, chacun vers son propre exercice (voir with_guided).
Les lignes sont ajoutées à la création du cours et, pour un cours déjà en base, par
`python -m scripts.add_tutorial_links`. Données pures, sans dépendance.
"""

import re

# Steppers interactifs et leur intitulé. Doit rester aligné avec frontend/src/features/tutorials/catalog.ts.
STEPPERS: dict[str, str] = {
    "pgcd/bezout": "Algorithme d'Euclide et identité de Bézout",
    "congruence/classmodulo": "Classe modulo n",
    "congruence/proof": "Montrer que a ≡ b (mod n)",
    "congruence/periodicite": "Puissances modulo n : périodicité et exponentiation rapide",
    "congruence/fermatmethods": "Petit théorème de Fermat",
    "congruence/modular-equation": "Équation a·x ≡ b (mod n)",
    "congruence/eqmodulaire": "Équation a·x ≡ b (mod n) par Euclide étendu",
    "congruence/inversemodulon": "Inverse modulo n",
    "complexes/transformations": "Transformations du plan complexe",
    "complexes/image": "Image d'un point par une transformation",
    "complexes/nature": "Reconnaître une transformation z′ = az + b",
}

# Chapitres d'exercices guidés (frontend/src/features/tutorials/Guided) : un par chapitre des quatre cours.
GUIDED: dict[str, str] = {
    "algebre/second-degre": "Polynômes et équations du second degré",
    "algebre/complexes-algebrique": "Nombres complexes : forme algébrique",
    "algebre/complexes-exponentielle": "Nombres complexes : forme trigonométrique et exponentielle",
    "algebre/suites": "Suites numériques et récurrence",
    "algebre/matrices": "Matrices et systèmes linéaires",
    "algebre/statistiques": "Statistiques descriptives et ajustement affine",
    "algebre/variables-aleatoires": "Variables aléatoires et loi binomiale",
    "algebre/matrices-3x3": "Matrices carrées d'ordre 3",
    "algebre/lois-continues": "Lois de probabilité continues",
    "analyse/limites": "Limites et continuité",
    "analyse/derivation": "Dérivation et applications",
    "analyse/ln-exp": "Logarithme et exponentielle",
    "analyse/integration": "Intégration",
    "analyse/equations-differentielles": "Équations différentielles",
    "analyse/etude-fonctions": "Étude de fonctions et convexité",
    "geometrie/produit-scalaire": "Produit scalaire dans le plan",
    "geometrie/espace": "Géométrie dans l'espace",
    "geometrie/barycentres": "Barycentres",
    "geometrie/droites-cercles": "Droites et cercles du plan",
    "geometrie/coniques": "Coniques",
    "geometrie/similitudes-indirectes": "Similitudes planes indirectes",
    "arithmetique/division-euclidienne": "Divisibilité et division euclidienne",
    "arithmetique/pgcd-ppcm": "PGCD et PPCM : problèmes",
    "arithmetique/gauss": "Théorème de Gauss et premiers entre eux",
    "arithmetique/nombres-premiers": "Nombres premiers et décomposition",
    "arithmetique/diophantiennes": "Équations diophantiennes : problèmes de monnaie",
    "arithmetique/numeration": "Numération et changements de base",
}

KNOWN_TUTORIALS: dict[str, str] = {**STEPPERS, **GUIDED}

HEADING = re.compile(r"^(EXERCICE|DÉFI|EXEMPLE)\b")
SOLUTION = re.compile(r"^[—–-]{2,}\s*SOLUTION\b")
TUTORIAL = re.compile(r"^Tutoriel\s*:")
# Leçon d'exercices d'un chapitre : « 1.3 Exercices corrigés et défis », « 2.5 Défis : Bronze, Argent, Or »
EXERCISE_LESSON = re.compile(r"^(\d+)\.\d+\s+(Exercices|Défis)\b")
EXERCISE = re.compile(r"^EXERCICE\s+(\d+)\b")
CHALLENGE = re.compile(r"^DÉFI\s+(BRONZE|ARGENT|OR)\b")


def exercise_key(heading: str) -> tuple[str, str] | None:
    """« EXERCICE 2 · Niveau moyen » -> (« EXERCICE 2 », « ex2 ») ; « DÉFI OR » -> (« DÉFI OR », « or »)."""
    if m := EXERCISE.match(heading):
        return m.group(0), f"ex{m.group(1)}"
    if m := CHALLENGE.match(heading):
        return m.group(0), m.group(1).lower()
    return None


def tutorial_path(link: str) -> str:
    """« algebre/suites?ex=ex2 » -> « algebre/suites »."""
    return link.split("?", 1)[0]


def guided_links(modules: list[dict], chapters: dict[str, str]) -> dict[str, dict[str, str]]:
    """Table des liens vers les exercices guidés : chaque exercice ou défi des chapitres listés -> son exercice."""
    table: dict[str, dict[str, str]] = {}
    for module in modules:
        for lesson in module["lessons"]:
            m = EXERCISE_LESSON.match(lesson["title"])
            if not m or m.group(1) not in chapters:
                continue
            for line in lesson["content"].split("\n"):
                found = exercise_key(line.strip())
                if found:
                    key, slug = found
                    table.setdefault(lesson["title"], {})[key] = f"{chapters[m.group(1)]}?ex={slug}"
    return table


def with_guided(
    modules: list[dict], manual: dict[str, dict[str, str]], chapters: dict[str, str]
) -> dict[str, dict[str, str]]:
    """Liens choisis à la main (prioritaires) complétés par les exercices guidés des chapitres listés."""
    table = {title: dict(links) for title, links in guided_links(modules, chapters).items()}
    for title, links in manual.items():
        merged = table.setdefault(title, {})
        for key, path in links.items():
            for other in [k for k in merged if k.startswith(key)]:
                del merged[other]
            merged[key] = path
    return table


def add_tutorial_lines(content: str, links: dict[str, str]) -> str:
    """Insère « Tutoriel : <chemin> » avant la solution de chaque exercice listé.

    Idempotent : un exercice qui a déjà une ligne « Tutoriel : » n'est pas modifié.
    """
    out: list[str] = []
    current: str | None = None  # chemin à insérer pour l'exercice en cours
    has_link = False
    for line in content.split("\n"):
        stripped = line.strip()
        if HEADING.match(stripped):
            current = next((path for key, path in links.items() if stripped.startswith(key)), None)
            has_link = False
        elif TUTORIAL.match(stripped):
            has_link = True
        elif SOLUTION.match(stripped) and current and not has_link:
            out.append(f"Tutoriel : {current}")
            has_link = True
        out.append(line)
    return "\n".join(out)


def apply_tutorials(modules: list[dict], tutorials: dict[str, dict[str, str]]) -> None:
    """Ajoute les lignes « Tutoriel : » au contenu des leçons concernées (modifie `modules`)."""
    for module in modules:
        for lesson in module["lessons"]:
            if lesson["title"] in tutorials:
                lesson["content"] = add_tutorial_lines(
                    lesson["content"], tutorials[lesson["title"]]
                )


def problems(lessons: list[dict], tutorials: dict[str, dict[str, str]]) -> list[str]:
    """Contrôle que chaque lien vise un tutoriel connu et un exercice qui existe, dans une leçon unique."""
    found: list[str] = []
    titles = [lesson["title"] for lesson in lessons]
    by_title = {lesson["title"]: lesson["content"] for lesson in lessons}
    for title, links in tutorials.items():
        if title not in by_title:
            found.append(f"tutoriels : leçon introuvable « {title} »")
            continue
        if titles.count(title) > 1:
            found.append(f"tutoriels : plusieurs leçons s'appellent « {title} »")
        headings = [
            line.strip() for line in by_title[title].split("\n") if HEADING.match(line.strip())
        ]
        for key, path in links.items():
            if tutorial_path(path) not in KNOWN_TUTORIALS:
                found.append(f"{title} : tutoriel inconnu « {path} »")
            if not any(h.startswith(key) for h in headings):
                found.append(f"{title} : exercice introuvable « {key} »")
    return found
