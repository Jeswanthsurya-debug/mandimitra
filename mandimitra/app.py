"""MandiMitra API: mandi ranking, grounded Q&A, and secure, demo-friendly accounts."""
import hashlib, hmac, os, re, secrets, sqlite3, time
from collections import defaultdict
from werkzeug.middleware.proxy_fix import ProxyFix
from flask import Flask, jsonify, request, session
from data import CROPS, DATA_BADGE, MANDIS, TOWNS
from engine import advice, rank_mandis
from parser import parse
from rag import ask

app = Flask(__name__, static_folder="static", static_url_path="/static")
app.config.update(
    SECRET_KEY=os.environ.get("SECRET_KEY") or secrets.token_hex(32),
    SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Strict",
    SESSION_COOKIE_SECURE=os.environ.get("PROD") == "1",
    MAX_CONTENT_LENGTH=4096, PERMANENT_SESSION_LIFETIME=3600)
if os.environ.get("PROD") == "1":  # Cloud Run: read the real client IP so limits are per person
    app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1)
HITS, FAILS = defaultdict(list), defaultdict(list)
EMAIL = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,255}\.[^@\s]{2,}$")
CSP = ("default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self'; "
       "img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")


def err(msg, code=400):
    return jsonify(error=msg), code


def limited(store, key, limit, window):
    now = time.time()
    store[key] = [t for t in store[key] if now - t < window]
    return len(store[key]) >= limit


def q(sql, args=()):
    c = sqlite3.connect(os.environ.get("DB_PATH", "users.db"))
    try:
        c.execute("CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY, pw BLOB)")
        cur = c.execute(sql, args)
        c.commit()
        return cur.fetchone()
    finally:
        c.close()


def hash_pw(pw, salt=None):
    salt = salt or os.urandom(16)
    return salt + hashlib.scrypt(pw.encode(), salt=salt, n=2 ** 14, r=8, p=1, dklen=32)


@app.before_request
def guard():
    if limited(HITS, request.remote_addr, 120, 60):
        return err("Too many requests. Wait a minute.", 429)
    HITS[request.remote_addr].append(time.time())
    if request.method == "POST" and request.headers.get("X-Requested-With") != "fetch":
        return err("Bad request")


@app.after_request
def headers(r):
    r.headers.update({"Content-Security-Policy": CSP, "X-Content-Type-Options": "nosniff",
                      "Referrer-Policy": "no-referrer", "X-Frame-Options": "DENY",
                      "Permissions-Policy": "camera=(), geolocation=(), microphone=(self)"})
    if request.path.startswith("/static"):
        r.headers["Cache-Control"] = "public, max-age=3600"
    return r


@app.get("/")
def home():
    return app.send_static_file("index.html")


@app.get("/healthz")
def healthz():
    return jsonify(ok=True)


@app.get("/api/mandis")
def mandis():
    return jsonify({n: {"lat": m[0], "lon": m[1], "names": TOWNS[n]} for n, m in MANDIS.items()})


@app.post("/api/plan")
def plan():
    d = request.get_json(silent=True) or {}
    text = d.get("text")
    p = parse(text) if isinstance(text, str) and len(text) <= 200 else d
    crop, origin = p.get("crop"), p.get("origin")
    try:
        qty = float(p.get("qty"))
    except (TypeError, ValueError):
        qty = 0
    if crop not in CROPS or origin not in MANDIS or not 1 <= qty <= 5000:
        return err("Say a crop (soybean, wheat, gram, maize), 1 to 5000 quintal, and a town like Mhow.")
    rows = rank_mandis(crop, qty, origin)
    return jsonify(badge=DATA_BADGE, crop=crop, qty=qty, origin=origin, rows=rows[:5], advice=advice(rows[0]))


@app.post("/api/ask")
def ask_route():
    d = request.get_json(silent=True) or {}
    question = d.get("q")
    if not isinstance(question, str) or not 3 <= len(question.strip()) <= 300:
        return err("Ask a question of 3 to 300 characters.")
    return jsonify(**ask(question.strip(), d.get("lang", "en")))


def credentials():
    d = request.get_json(silent=True) or {}
    return str(d.get("email", "")).strip().lower()[:320], str(d.get("password", ""))


@app.post("/api/register")
def register():
    email, pw = credentials()
    if not EMAIL.match(email) or not 8 <= len(pw) <= 128:
        return err("Use a valid email and a password of 8 to 128 characters.")
    try:
        q("INSERT INTO users VALUES(?,?)", (email, hash_pw(pw)))
    except sqlite3.IntegrityError:
        return err("Could not create this account.")
    session.clear(); session.permanent = True; session["u"] = email
    return jsonify(email=email)


@app.post("/api/login")
def login():
    email, pw = credentials()
    key = (request.remote_addr, email)
    if limited(FAILS, key, 5, 600):
        return err("Too many attempts. Try again in 10 minutes.", 429)
    row = q("SELECT pw FROM users WHERE email=?", (email,))
    stored = row[0] if row else hash_pw("x" * 8, b"0" * 16)  # equal work for unknown emails
    if not (row and hmac.compare_digest(stored[16:], hash_pw(pw[:128], stored[:16])[16:])):
        FAILS[key].append(time.time())
        return err("Invalid email or password.", 401)
    session.clear(); session.permanent = True; session["u"] = email
    return jsonify(email=email)


@app.post("/api/logout")
def logout():
    session.clear()
    return jsonify(ok=True)


@app.get("/api/me")
def me():
    return jsonify(email=session.get("u"))


if __name__ == "__main__":
    app.run(port=int(os.environ.get("PORT", 8080)))
