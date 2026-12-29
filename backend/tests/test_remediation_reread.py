"""« Relire la leçon » : le cours du chapitre, pas la page « Défis » qui porte le quiz."""

from app.services.remediation_service import lessons_to_reread


def _lesson(i: str, title: str) -> dict:
    return {"_id": i, "title": title}


def test_course_lessons_and_examples_are_chosen():
    chapter = [
        _lesson("a", "2.1 Leçon : PGCD et algorithme d'Euclide"),
        _lesson("b", "2.2 Leçon : PPCM"),
        _lesson("c", "2.3 Exemples résolus pas à pas"),
        _lesson("d", "2.4 Exercices corrigés (avec indices)"),
        _lesson("e", "2.5 Défis : Bronze, Argent, Or"),
    ]
    assert lessons_to_reread(chapter, [{"lesson_id": "e"}]) == ["a", "b", "c"]


def test_unrecognised_titles_fall_back_to_the_first_lesson():
    chapter = [_lesson("a", "Introduction"), _lesson("b", "Quiz final")]
    assert lessons_to_reread(chapter, [{"lesson_id": "b"}]) == ["a"]


def test_no_lesson_keeps_the_quiz_lesson():
    assert lessons_to_reread([], [{"lesson_id": "z"}]) == ["z"]
