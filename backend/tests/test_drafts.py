"""Brouillons des élèves : enregistrement, droits d'accès, copie figée à l'envoi, vue enseignant."""

from tests.helpers import build_course, login_with_role, new_client, submit

TRAIT = {
    "type": "trait",
    "outil": "stylo",
    "couleur": "#1f2937",
    "epaisseur": 4,
    "points": [[10.123, 20.456, 0.5], [30, 40, 0.5]],
}
TEXTE = {
    "type": "texte",
    "x": 20,
    "y": 60,
    "contenu": "3² ≡ 2 [7]",
    "couleur": "#2563eb",
    "taille": 26,
}

FORMULE = {
    "type": "formule",
    "x": 40,
    "y": 120,
    "source": "1/2 + √3/2",
    "couleur": "#1f2937",
    "taille": 26,
    "largeur": 120.5,
    "hauteur": 48,
}


def brouillon(*elements) -> dict:
    return {"version": 2, "fond": "quadrille", "hauteur": 750, "elements": list(elements)}


async def _setup(teacher, student):
    await login_with_role(teacher, "prof", "instructor")
    ids = await build_course(teacher)
    await login_with_role(student, "eleve", "student")
    r = await student.post("/api/enrollments/", json={"course_id": ids["course"]})
    assert r.status_code == 201, r.text
    return ids, r.json()["id"]


async def test_student_saves_and_reads_own_draft(client):
    async with new_client() as student:
        ids, _ = await _setup(client, student)
        url = f"/api/drafts/questions/{ids['question']}"

        r = await student.put(url, json=brouillon(TRAIT, TEXTE, FORMULE))
        assert r.status_code == 200, r.text
        assert r.json()["updated_at"]

        mine = (await student.get(f"{url}/me")).json()
        assert mine["quiz_id"] == ids["quiz"]
        assert mine["data"]["elements"][1]["contenu"] == "3² ≡ 2 [7]"
        assert mine["data"]["elements"][2]["source"] == "1/2 + √3/2"
        # Coordonnées arrondies au dixième pour alléger le stockage
        assert mine["data"]["elements"][0]["points"][0] == [10.1, 20.5, 0.5]

        # Une seule version en cours : le second envoi remplace le premier
        assert (await student.put(url, json=brouillon(TEXTE))).status_code == 200
        quiz = (await student.get(f"/api/drafts/quizzes/{ids['quiz']}/me")).json()
        assert len(quiz) == 1 and len(quiz[0]["data"]["elements"]) == 1

        # Brouillon vidé : supprimé
        r = await student.put(url, json=brouillon())
        assert r.status_code == 200 and r.json()["updated_at"] is None
        assert (await student.get(f"{url}/me")).json() is None


async def test_draft_requires_enrollment(client):
    await login_with_role(client, "prof", "instructor")
    ids = await build_course(client)
    async with new_client() as outsider:
        await login_with_role(outsider, "curieux", "student")
        r = await outsider.put(f"/api/drafts/questions/{ids['question']}", json=brouillon(TRAIT))
        assert r.status_code == 403
        assert (
            await outsider.get(f"/api/drafts/quizzes/{ids['quiz']}/students")
        ).status_code == 403
    async with new_client() as anonymous:
        assert (
            await anonymous.put(f"/api/drafts/questions/{ids['question']}", json=brouillon(TRAIT))
        ).status_code == 401


async def test_invalid_drafts_are_rejected(client):
    async with new_client() as student:
        ids, _ = await _setup(client, student)
        url = f"/api/drafts/questions/{ids['question']}"
        mauvais = [
            brouillon({**TRAIT, "couleur": "red"}),
            brouillon({**TRAIT, "points": []}),
            brouillon({**TRAIT, "points": [[1e9, 0, 0.5]]}),
            brouillon({**TEXTE, "contenu": "x" * 5000}),
            brouillon({**FORMULE, "source": "1/2" * 300}),
            brouillon({**FORMULE, "latex": "\\href{javascript:alert(1)}{x}", "source": ""}),
            brouillon({"type": "image", "src": "http://exemple.test/a.png"}),
            {**brouillon(TRAIT), "hauteur": 100_000},
            brouillon(*[{**TRAIT, "points": [[1, 1, 0.5]] * 1500}] * 101),  # plus de 80 000 points
        ]
        for corps in mauvais:
            assert (await student.put(url, json=corps)).status_code == 422
        assert (
            await student.put("/api/drafts/questions/pas-un-id", json=brouillon(TRAIT))
        ).status_code == 400


async def test_teacher_sees_draft_frozen_at_submission(client):
    teacher = client
    async with new_client() as student:
        ids, enrollment_id = await _setup(teacher, student)
        url = f"/api/drafts/questions/{ids['question']}"
        assert (await student.put(url, json=brouillon(TRAIT, TEXTE))).status_code == 200

        r = await submit(student, ids, enrollment_id, "4")
        assert r.status_code == 200, r.text
        attempt_id = r.json()["id"]

        # Après l'envoi, l'élève continue d'écrire : la copie figée ne bouge pas
        assert (await student.put(url, json=brouillon(TRAIT))).status_code == 200

        # L'élève ne voit pas la liste de la classe
        assert (await student.get(f"/api/drafts/quizzes/{ids['quiz']}/students")).status_code == 403

        eleves = (await teacher.get(f"/api/drafts/quizzes/{ids['quiz']}/students")).json()
        assert len(eleves) == 1
        assert eleves[0]["username"] == "eleve"
        assert eleves[0]["questions"] == 1 and eleves[0]["attempts"] == 1

        detail = (
            await teacher.get(f"/api/drafts/quizzes/{ids['quiz']}/students/{eleves[0]['user_id']}")
        ).json()
        fige = next(d for d in detail if d["attempt_id"] == attempt_id)
        en_cours = next(d for d in detail if d["attempt_id"] is None)
        assert len(fige["data"]["elements"]) == 2 and fige["submitted_at"]
        assert len(en_cours["data"]["elements"]) == 1


async def test_other_teacher_cannot_read_drafts(client):
    async with new_client() as student:
        ids, _ = await _setup(client, student)
        await student.put(f"/api/drafts/questions/{ids['question']}", json=brouillon(TRAIT))
    async with new_client() as other:
        await login_with_role(other, "autreprof", "instructor")
        assert (await other.get(f"/api/drafts/quizzes/{ids['quiz']}/students")).status_code == 403


async def test_deleting_question_removes_its_drafts(client):
    async with new_client() as student:
        ids, _ = await _setup(client, student)
        await student.put(f"/api/drafts/questions/{ids['question']}", json=brouillon(TRAIT))
        assert (await client.delete(f"/api/questions/{ids['question']}")).status_code == 200
        assert (await client.get(f"/api/drafts/quizzes/{ids['quiz']}/students")).json() == []
