import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
import pytest
from app import app
from engine import net_income, rank_mandis
from parser import parse
from rag import search

H = {"X-Requested-With": "fetch"}


@pytest.fixture
def c(tmp_path, monkeypatch):
    monkeypatch.setenv("DB_PATH", str(tmp_path / "t.db"))
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    return app.test_client()


def test_net_income_math():
    assert net_income(5000, 10, 0, spoil=0) == 49800.0


def test_ranking_is_sorted_and_farther_mandi_can_win():
    rows = rank_mandis("soybean", 20, "Mhow")
    assert [r["net"] for r in rows] == sorted((r["net"] for r in rows), reverse=True)
    assert rows[0]["mandi"] == "Mandsaur"


def test_parser_english_and_hindi():
    want = {"crop": "soybean", "qty": 20.0, "origin": "Mhow"}
    assert parse("soybean 20 quintal Mhow") == want
    assert parse("सोयाबीन २० क्विंटल महू") == want
    assert parse("సోయాబీన్ 20 క్వింటాళ్లు మౌ") == want
    assert parse("சோயாபீன் ௨௦ குவிண்டால் மௌ") == want


def test_plan_ok_and_invalid(c):
    r = c.post("/api/plan", json={"text": "soybean 20 quintal Mhow"}, headers=H)
    assert r.status_code == 200 and r.json["rows"][0]["mandi"] == "Mandsaur"
    assert c.post("/api/plan", json={"text": "hello"}, headers=H).status_code == 400
    assert c.post("/api/plan", json={"crop": "soybean", "qty": 99999, "origin": "Mhow"}, headers=H).status_code == 400


def test_csrf_header_and_security_headers(c):
    assert c.post("/api/plan", json={"text": "wheat 5 Indore"}).status_code == 400
    r = c.get("/")
    assert "default-src 'self'" in r.headers["Content-Security-Policy"] and r.headers["X-Frame-Options"] == "DENY"


def test_rag_grounded_and_refuses(c):
    a = c.post("/api/ask", json={"q": "What is e-NAM?"}, headers=H).json
    assert a["sources"][0]["title"] == "e-NAM"
    assert c.post("/api/ask", json={"q": "capital of France"}, headers=H).json["sources"] == []
    assert search("storage of grain")[0][0] == "Safe grain storage"


def test_auth_flow_and_lockout(c):
    cred = {"email": "farmer@example.com", "password": "correct-horse"}
    assert c.post("/api/register", json=cred, headers=H).status_code == 200
    assert c.get("/api/me").json["email"] == "farmer@example.com"
    c.post("/api/logout", json={}, headers=H)
    assert c.get("/api/me").json["email"] is None
    bad = {"email": "farmer@example.com", "password": "wrong-pass"}
    assert [c.post("/api/login", json=bad, headers=H).status_code for _ in range(6)] == [401] * 5 + [429]
