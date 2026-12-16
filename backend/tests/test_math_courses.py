import pytest

from scripts.seed_course import COURSES, load

SLUGS = list(COURSES)
CHAPTERS = {"algebre": 9, "analyse": 6, "geometrie": 7, "concours": 6}


@pytest.mark.parametrize("slug", SLUGS)
def test_course_data_is_valid(slug):
    assert load(slug).validate() == []


@pytest.mark.parametrize("slug", [s for s in SLUGS if s != "arithmetique"])
def test_new_courses_follow_the_pedagogical_structure(slug):
    data = load(slug)
    assert data.COURSE["category"] == "Mathématiques"
    assert "Objectifs pédagogiques" in data.COURSE["description"]
    assert len(data.MODULES) == CHAPTERS[slug]
    for module in data.MODULES:
        titles = [lesson["title"] for lesson in module["lessons"]]
        assert any("Exemples résolus" in t for t in titles)
        assert any("Exercices corrigés" in t for t in titles)
        # Les exercices ont des indices et une solution masquée
        exercises = next(l for l in module["lessons"] if "Exercices corrigés" in l["title"])["content"]
        assert "Indice 1 :" in exercises and "—— SOLUTION ——" in exercises
    # Seul le dernier quiz est un examen chronométré
    for module in data.MODULES[:-1]:
        assert module["quiz"]["time_limit"] is None
    final = data.MODULES[-1]["quiz"]
    assert final["title"].startswith("Examen final")
    assert final["time_limit"] and final["max_attempts"] == 2 and final["passing_score"] == 70


def test_course_titles_are_unique():
    titles = [load(s).COURSE["title"] for s in SLUGS]
    assert len(set(titles)) == len(titles)


def test_dollar_signs_are_balanced_in_every_lesson():
    # Un $ isolé casserait le rendu des formules dans une leçon
    for slug in SLUGS:
        for module in load(slug).MODULES:
            for lesson in module["lessons"]:
                assert lesson["content"].replace("$$", "").count("$") % 2 == 0, lesson["title"]
