import base64

import pytest

from app.services.site_rules import MAX_LOGO_BYTES, check_http_url, check_logo_data_uri, slugify


def test_slugify():
    assert slugify("Les suites numériques !") == "les-suites-numeriques"
    assert slugify("  Œuvre & Co  ") == "uvre-co"
    assert slugify("???") == ""
    assert len(slugify("a" * 200)) <= 80


@pytest.mark.parametrize("bad", ["javascript:alert(1)", "data:text/html,x", "ftp://x.com", "//x.com", "http://", ""])
def test_url_refusee(bad):
    with pytest.raises(ValueError):
        check_http_url(bad)


def test_url_acceptee():
    assert check_http_url(" https://exemple.ml/page?a=1 ") == "https://exemple.ml/page?a=1"


def _uri(mime, raw):
    return f"data:{mime};base64,{base64.b64encode(raw).decode()}"


def test_logo():
    assert check_logo_data_uri(_uri("image/png", b"\x89PNG"))
    assert check_logo_data_uri(_uri("image/svg+xml", b"<svg/>"))
    for bad in (_uri("text/html", b"<script>"), _uri("image/gif", b"GIF"), "https://x/y.png", "data:image/png;base64,@@@"):
        with pytest.raises(ValueError):
            check_logo_data_uri(bad)
    with pytest.raises(ValueError):
        check_logo_data_uri(_uri("image/png", b"x" * (MAX_LOGO_BYTES + 1)))
