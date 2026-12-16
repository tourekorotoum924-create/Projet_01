from tests.helpers import login_with_role, new_client


async def _admin():
    c = new_client()
    await login_with_role(c, "boss", "admin")
    return c


async def test_public_settings_defaults_and_admin_update():
    anon = new_client()
    assert (await anon.get("/api/site/settings")).json()["company_name"] == "Sira Mathlab"
    admin = await _admin()
    r = await admin.put("/api/site/admin/settings", json={"presentation": "Bienvenue", "contact_email": "a@b.ml"})
    assert r.status_code == 200 and r.json()["presentation"] == "Bienvenue"
    assert (await anon.get("/api/site/settings")).json()["contact_email"] == "a@b.ml"


async def test_admin_routes_forbidden_for_others():
    anon, student = new_client(), new_client()
    await login_with_role(student, "eleve", "student")
    assert (await anon.put("/api/site/admin/settings", json={})).status_code == 401
    assert (await student.get("/api/site/admin/messages")).status_code == 403
    assert (await student.get("/api/site/admin/blog")).status_code == 403


async def test_blog_draft_hidden_until_published_unique_slug():
    admin, anon = await _admin(), new_client()
    post = (await admin.post("/api/site/admin/blog", json={"title": "Les suites", "content": "Texte $u_n$"})).json()
    assert post["slug"] == "les-suites" and post["published"] is False
    assert (await anon.get("/api/site/blog")).json() == []
    assert (await anon.get("/api/site/blog/les-suites")).status_code == 404
    other = (await admin.post("/api/site/admin/blog", json={"title": "Les suites", "content": "x"})).json()
    assert other["slug"] == "les-suites-2"
    await admin.put(f"/api/site/admin/blog/{post['id']}", json={"published": True})
    listing = (await anon.get("/api/site/blog")).json()
    assert [p["slug"] for p in listing] == ["les-suites"] and "content" not in listing[0]
    assert (await anon.get("/api/site/blog/les-suites")).json()["content"] == "Texte $u_n$"


async def test_ads_reject_dangerous_links_and_filter_inactive():
    admin, anon = await _admin(), new_client()
    bad = await admin.post("/api/site/admin/ads", json={"title": "x", "link_url": "javascript:alert(1)"})
    assert bad.status_code == 422
    ad = (await admin.post("/api/site/admin/ads", json={"title": "Promo", "link_url": "https://x.ml"})).json()
    assert len((await anon.get("/api/site/ads", params={"placement": "home"})).json()) == 1
    await admin.put(f"/api/site/admin/ads/{ad['id']}", json={"title": "Promo", "link_url": "https://x.ml", "active": False})
    assert (await anon.get("/api/site/ads")).json() == []


async def test_testimonial_moderation_flow():
    admin, student, anon = await _admin(), new_client(), new_client()
    await login_with_role(student, "eleve", "student")
    body = {"author_name": "Awa", "text": "Très bon cours, merci !", "rating": 5}
    assert (await student.post("/api/site/testimonials", json=body)).status_code == 201
    assert (await student.post("/api/site/testimonials", json=body)).status_code == 409
    assert (await anon.get("/api/site/testimonials")).json() == []
    pending = (await admin.get("/api/site/admin/testimonials")).json()
    assert len(pending) == 1
    await admin.put(f"/api/site/admin/testimonials/{pending[0]['id']}", json={"approved": True})
    assert len((await anon.get("/api/site/testimonials")).json()) == 1


async def test_contact_form_honeypot_and_admin_inbox():
    admin, anon = await _admin(), new_client()
    ok = {"name": "Moussa", "email": "m@x.ml", "message": "Bonjour, une question."}
    assert (await anon.post("/api/site/contact", json=ok)).status_code == 201
    assert (await anon.post("/api/site/contact", json={**ok, "website": "http://spam"})).status_code == 201
    assert (await anon.post("/api/site/contact", json={**ok, "message": "court"})).status_code == 422
    inbox = (await admin.get("/api/site/admin/messages")).json()
    assert len(inbox) == 1 and inbox[0]["read"] is False
