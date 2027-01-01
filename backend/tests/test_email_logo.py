"""En-tête des e-mails : logo affiché seulement si le site est public."""

from app.core.config import settings
from app.services.email_service import reset_email


def test_logo_uses_the_public_site(monkeypatch):
    monkeypatch.setattr(settings, "PUBLIC_URL", "https://exemple.test/")
    html = reset_email("awa", "https://exemple.test/reset?token=x", 30)[2]
    assert 'src="https://exemple.test/icon-192.png"' in html
    assert "Sira MathLab" in html


def test_no_image_when_the_site_is_local(monkeypatch):
    monkeypatch.setattr(settings, "PUBLIC_URL", "http://localhost:5173")
    html = reset_email("awa", "http://localhost:5173/reset?token=x", 30)[2]
    assert "<img" not in html
    assert "Sira MathLab" in html
