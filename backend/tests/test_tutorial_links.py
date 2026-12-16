"""Liens « Revoir la méthode pas à pas » vers les steppers (données pures, sans base)."""

import re

import pytest

from scripts.data.arithmetique_terminale_c.course import MODULES, TUTORIALS, validate
from scripts.data.tutorial_links import (
    KNOWN_TUTORIALS,
    add_tutorial_lines,
    exercise_key,
    tutorial_path,
    with_guided,
)

COURSES = [
    "algebre_terminale_c",
    "analyse_terminale_c",
    "arithmetique_terminale_c",
    "geometrie_terminale_c",
]

EXERCISES = """EXERCICE 1 · Niveau facile
Énoncé : calculer 2 + 2.
Indice 1 : addition.
—— SOLUTION ——
4.

EXERCICE 2 · Niveau moyen
Énoncé : calculer 3 × 3.
—— SOLUTION ——
9."""


def test_link_is_inserted_just_before_the_solution_of_the_listed_exercise():
    out = add_tutorial_lines(EXERCISES, {"EXERCICE 2": "pgcd/bezout"}).split("\n")
    i = out.index("Tutoriel : pgcd/bezout")
    assert out[i - 1] == "Énoncé : calculer 3 × 3."
    assert out[i + 1] == "—— SOLUTION ——"
    assert out.count("Tutoriel : pgcd/bezout") == 1


def test_insertion_is_idempotent():
    once = add_tutorial_lines(
        EXERCISES, {"EXERCICE 1": "pgcd/bezout", "EXERCICE 2": "congruence/proof"}
    )
    assert (
        add_tutorial_lines(once, {"EXERCICE 1": "pgcd/bezout", "EXERCICE 2": "congruence/proof"})
        == once
    )


def test_existing_link_written_by_an_instructor_is_kept():
    edited = EXERCISES.replace(
        "Indice 1 : addition.", "Indice 1 : addition.\nTutoriel : congruence/proof"
    )
    assert add_tutorial_lines(edited, {"EXERCICE 1": "pgcd/bezout"}) == edited


def test_course_data_contains_every_link_and_only_known_steppers():
    assert validate() == []
    lessons = {l["title"]: l["content"] for m in MODULES for l in m["lessons"]}
    expected = sum(len(links) for links in TUTORIALS.values())
    found = sum(c.count("\nTutoriel : ") for c in lessons.values())
    assert found == expected
    for content in lessons.values():
        for line in content.split("\n"):
            if line.startswith("Tutoriel :"):
                assert tutorial_path(line.split(":", 1)[1].strip()) in KNOWN_TUTORIALS


def test_geometry_course_links_complex_exercises():
    from scripts.data.geometrie_terminale_c.course import MODULES as GEO
    from scripts.data.geometrie_terminale_c.course import validate as validate_geo
    from scripts.data.geometrie_terminale_c.tutorials import LINKS as GEO_LINKS

    assert validate_geo() == []
    lesson = next(
        x for m in GEO for x in m["lessons"] if x["title"] == "2.3 Exercices corrigés et défis"
    )
    assert lesson["content"].count("\nTutoriel : complexes/image") == 3
    assert lesson["content"].count("\nTutoriel : complexes/nature") == 2
    assert sum(len(v) for v in GEO_LINKS.values()) == 5


def test_exercise_keys():
    assert exercise_key("EXERCICE 2 · Niveau moyen") == ("EXERCICE 2", "ex2")
    assert exercise_key("DÉFI OR") == ("DÉFI OR", "or")
    assert exercise_key("DÉFI BRONZE") == ("DÉFI BRONZE", "bronze")
    assert exercise_key("EXEMPLE 1 : résoudre") is None


def test_manual_links_win_over_guided_ones():
    modules = [{"lessons": [{"title": "1.3 Exercices corrigés et défis", "content": EXERCISES}]}]
    table = with_guided(
        modules,
        {"1.3 Exercices corrigés et défis": {"EXERCICE 2": "pgcd/bezout"}},
        {"1": "algebre/suites"},
    )
    assert table == {
        "1.3 Exercices corrigés et défis": {
            "EXERCICE 1": "algebre/suites?ex=ex1",
            "EXERCICE 2": "pgcd/bezout",
        }
    }


@pytest.mark.parametrize("name", COURSES)
def test_every_exercise_of_the_four_courses_has_a_button(name):
    course = __import__(f"scripts.data.{name}.course", fromlist=["MODULES"])
    assert course.validate() == []
    for module in course.MODULES:
        for lesson in module["lessons"]:
            if not re.match(r"^\d+\.\d+\s+(Exercices|Défis)", lesson["title"]):
                continue
            blocks = re.split(r"\n(?=EXERCICE \d|DÉFI )", lesson["content"])
            for block in blocks[1:] if not blocks[0].startswith(("EXERCICE", "DÉFI")) else blocks:
                assert "\nTutoriel : " in block, f"{lesson['title']} : {block.splitlines()[0]}"


# La correspondance lien -> exercice servi par l'API est vérifiée dans test_content_protection.py
