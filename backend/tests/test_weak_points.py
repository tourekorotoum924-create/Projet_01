from app.services.weak_points import aggregate_weak_points

CH = {"q1": "A", "q2": "A", "q3": "B", "q4": "B"}


def att(*pairs):
    return {"answers": [{"question_id": q, "is_correct": ok} for q, ok in pairs]}


def test_vide():
    assert aggregate_weak_points([], CH) == []


def test_taux_et_tri():
    rows = aggregate_weak_points(
        [att(("q1", False), ("q2", True), ("q3", False), ("q4", False))], CH
    )
    assert [r["chapter_id"] for r in rows] == ["B", "A"]
    b = rows[0]
    assert (b["answered"], b["wrong"], b["error_rate"], b["still_wrong"]) == (2, 2, 100.0, 2)


def test_still_wrong_utilise_la_derniere_reponse():
    rows = aggregate_weak_points(
        [att(("q1", False), ("q2", False)), att(("q1", True), ("q2", False))], CH
    )
    a = rows[0]
    assert a["wrong"] == 3 and a["answered"] == 4 and a["still_wrong"] == 1


def test_question_inconnue_ignoree():
    assert aggregate_weak_points([att(("zzz", False))], CH) == []
