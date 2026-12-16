from scripts.data.arithmetique_terminale_c.course import COURSE, MODULES, validate


def test_course_data_is_valid():
    assert validate() == []


def test_course_follows_the_pedagogical_structure():
    assert len(MODULES) == 8
    for module in MODULES[:7]:
        titles = [lesson["title"] for lesson in module["lessons"]]
        assert any("Exemples résolus" in t for t in titles)
        assert any("Exercices corrigés" in t for t in titles)
        assert any("Défis" in t for t in titles)
    # Chaque chapitre a son quiz ; l'examen final est chronométré
    assert all(m["quiz"]["questions"] for m in MODULES)
    final = MODULES[-1]["quiz"]
    assert final["time_limit"] == 20 and final["max_attempts"] == 2 and final["passing_score"] == 70


def test_course_metadata():
    assert COURSE["category"] == "Mathématiques"
    assert "Objectifs pédagogiques" in COURSE["description"]
    assert "Prérequis" in COURSE["description"]
