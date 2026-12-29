"""Ajout des nouvelles questions à un cours déjà chargé : seulement les absentes, sans doublon."""

import copy
import types

from app.core.database import questions_collection, users_collection
from scripts.seed_course import load, seed_one
from scripts.sync_quiz_questions import sync_one
from tests.helpers import login_with_role, new_client


async def test_new_numeric_questions_are_added_once():
    teacher = new_client()
    await login_with_role(teacher, "prof", "instructor")
    prof = await users_collection.find_one({"username": "prof"})

    full = load("arithmetique")
    # Cours chargé AVANT l'ajout des questions numériques
    old = types.SimpleNamespace(COURSE=full.COURSE, MODULES=copy.deepcopy(full.MODULES))
    for module in old.MODULES:
        module["quiz"]["questions"] = [
            q for q in module["quiz"]["questions"] if q.get("kind") != "number"
        ]
    assert await seed_one(old, str(prof["_id"]), True)
    assert await questions_collection.count_documents({"kind": "number"}) == 0

    expected = sum(q.get("kind") == "number" for m in full.MODULES for q in m["quiz"]["questions"])
    assert expected >= 4
    assert await sync_one(full, dry_run=False) == expected
    numbers = [q async for q in questions_collection.find({"kind": "number"})]
    assert len(numbers) == expected
    assert {"14", "4320", "840", "9"} <= {q["correct_answer"] for q in numbers}
    assert all(q["options"] == [] for q in numbers)

    # Deuxième passage : rien de plus
    assert await sync_one(full, dry_run=False) == 0
