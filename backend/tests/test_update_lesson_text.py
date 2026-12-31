"""Corrections de texte des leçons appliquées aux cours déjà en base (scripts/update_lesson_text.py)."""

import importlib

from scripts.data.lesson_updates import LESSON_UPDATES
from scripts.update_lesson_text import apply_updates

SLUGS = [
    "algebre_terminale_c",
    "analyse_terminale_c",
    "arithmetique_terminale_c",
    "concours_grandes_ecoles",
    "geometrie_terminale_c",
]


def _lessons() -> dict[tuple[str, str], str]:
    out = {}
    for slug in SLUGS:
        mod = importlib.import_module(f"scripts.data.{slug}.course")
        for module in mod.MODULES:
            for lesson in module["lessons"]:
                out[(mod.COURSE["title"], lesson["title"])] = lesson["content"].strip()
    return out


def test_the_table_matches_the_course_data():
    """Chaque ligne corrigée est bien dans la leçon actuelle : la table n'est pas en retard sur les données."""
    lessons = _lessons()
    for course, by_lesson in LESSON_UPDATES.items():
        for title, pairs in by_lesson.items():
            lines = lessons[(course, title)].split("\n")
            for old, new in pairs:
                assert new in lines, (title, new)
                assert old != new


def test_replaces_only_unchanged_lines_and_keeps_the_rest():
    content = "TITRE\nIndice 1 : calculez x.\nTutoriel : algebre/suites?ex=ex1\nIndice 2 : divisez par 2 (note du prof)."
    pairs = [
        ("Indice 1 : calculez x.", "Indice 1 : calcule x."),
        ("Indice 2 : divisez par 2.", "Indice 2 : divise par 2."),
    ]
    updated, replaced, missing = apply_updates(content, pairs)
    assert (
        updated
        == "TITRE\nIndice 1 : calcule x.\nTutoriel : algebre/suites?ex=ex1\nIndice 2 : divisez par 2 (note du prof)."
    )
    assert replaced == 1
    assert missing == ["Indice 2 : divisez par 2."]


def test_running_twice_changes_nothing():
    pairs = [("a", "b")]
    once, n1, _ = apply_updates("a\nc", pairs)
    twice, n2, missing = apply_updates(once, pairs)
    assert (once, n1) == ("b\nc", 1)
    assert (twice, n2, missing) == (once, 0, [])
