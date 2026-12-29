"""Outils communs aux cours : constructeurs de données et contrôle de structure (aucune dépendance)."""


def lesson(title: str, duration: int, content: str) -> dict:
    return {"title": title, "duration": duration, "video_url": None, "content": content}


# Questions tirées au hasard à chaque tentative de quiz (toutes si la banque en a moins)
QUESTIONS_PER_ATTEMPT = 8


def question(text: str, options: list[str], answer: str, explanation: str) -> dict:
    return {"question": text, "options": options, "answer": answer, "explanation": explanation}


def quiz(title, description, questions, passing_score=70, time_limit=None, max_attempts=3) -> dict:
    return {
        "title": title,
        "description": description,
        "passing_score": passing_score,
        "time_limit": time_limit,
        "max_attempts": max_attempts,
        "questions": questions,
    }


def chapter(title: str, description: str, lessons: list[dict], quiz_data: dict) -> dict:
    return {"title": title, "description": description, "lessons": lessons, "quiz": quiz_data}


def number_problems(quiz_title: str, q: dict) -> list[str]:
    """Question à réponse numérique : valeur lisible par le correcteur, explication présente."""
    from app.services.numeric_answer import UnreadableAnswer, read_number

    problems = []
    if q.get("options"):
        problems.append(f"{quiz_title} : une question numérique n'a pas de choix (« {q['question']} »)")
    try:
        read_number(q["answer"])
    except UnreadableAnswer:
        problems.append(f"{quiz_title} : valeur attendue illisible pour « {q['question']} »")
    if not q.get("explanation", "").strip():
        problems.append(f"{quiz_title} : explication manquante pour « {q['question']} »")
    return problems


def validate_modules(modules: list[dict], min_lessons: int = 3, min_questions: int = 4) -> list[str]:
    """Liste des problèmes de structure (vide si tout va bien)."""
    problems: list[str] = []
    titles: set[str] = set()
    for number, module in enumerate(modules, start=1):
        where = f"chapitre {number}"
        if len(module["lessons"]) < min_lessons:
            problems.append(f"{where} : au moins {min_lessons} leçons attendues")
        for lsn in module["lessons"]:
            if lsn["title"] in titles:
                problems.append(f"titre de leçon en double : {lsn['title']}")
            titles.add(lsn["title"])
            if not lsn["content"].strip():
                problems.append(f"{lsn['title']} : contenu vide")
            if lsn["duration"] <= 0:
                problems.append(f"{lsn['title']} : durée invalide")
            if "TODO" in lsn["content"]:
                problems.append(f"{lsn['title']} : TODO oublié")
        qz = module["quiz"]
        if len(qz["questions"]) < min_questions:
            problems.append(f"{where} : au moins {min_questions} questions de quiz attendues")
        if not 0 <= qz["passing_score"] <= 100:
            problems.append(f"{qz['title']} : seuil invalide")
        if qz["max_attempts"] < 1:
            problems.append(f"{qz['title']} : tentatives invalides")
        if qz["time_limit"] is not None and qz["time_limit"] < 1:
            problems.append(f"{qz['title']} : durée invalide")
        for q in qz["questions"]:
            if q.get("kind") == "number":
                # Réponse numérique : pas de choix, une valeur que le correcteur sait lire
                problems.extend(number_problems(qz["title"], q))
                continue
            options = q["options"]
            if len(options) < 2 or len(set(options)) != len(options):
                problems.append(f"{qz['title']} : options invalides pour « {q['question']} »")
            if q["answer"] not in options:
                problems.append(f"{qz['title']} : bonne réponse absente des choix de « {q['question']} »")
            if not q.get("explanation", "").strip():
                problems.append(f"{qz['title']} : explication manquante pour « {q['question']} »")
    return problems
