"""Exercices guidés (tutoriels pas à pas) : contenu servi aux seuls comptes connectés.

Le contenu vient de app/data/guided_exercises.json, produit par le frontend
(`npm run export:guided`, depuis frontend/src/features/tutorials/Guided/content). Il n'est pas inclus
dans les fichiers publics du site : un robot non connecté ne peut pas le lire.
"""

import json
from functools import cache
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "guided_exercises.json"


@cache
def _all() -> dict[str, dict]:
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


def guided_paths() -> list[str]:
    return sorted(_all())


def get_guide(path: str) -> dict | None:
    """Chapitre `path` (ex. « algebre/suites ») : {path, method, problems}, ou None s'il n'existe pas."""
    return _all().get(path)
