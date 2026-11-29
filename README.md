# MandiMitra

**Build 2036 · Track: The Rise of New India (Indore & Madhya Pradesh) · Team Coders**
Team leader: J. Jeswanth Surya

> **Problem:** Farmers in Indore and MP sell at the nearest mandi without knowing prices elsewhere, and lose income.

MandiMitra is a voice-first AI assistant that tells a farmer **which mandi and which day** gives the best **net income**, after transport, loading and spoilage. It speaks and listens in **English, Hindi, Telugu and Tamil**.

Demo video: _add link before submitting_

## What it does
- **Plan:** say or type "soybean 20 quintal Mhow". It ranks 12 MP mandis by net income and suggests selling today or waiting.
- **3D map:** mandis glow on a map of MP. An arc flies to the best mandi. Drag, use the buttons, or switch motion off.
- **Ask MandiMitra:** a grounded Q&A chat (RAG). It answers only from sourced notes (e-NAM, Agmarknet, PM-KISAN, MSP, storage) and says "no sourced answer" otherwise.
- **Languages and voice:** the whole UI, voice input and 🔊 read-aloud work in four languages.
- **Share:** send the plan on WhatsApp.
- **Accounts:** optional sign-in. A "Run demo" path needs no login.

## How it works
```mermaid
flowchart LR
  F[Farmer: voice or text] --> P[Parser: crop, quantity, town]
  P --> E[Engine: net income per mandi]
  E --> U[Ranked plan + 3D map]
  Q[Question] --> R[BM25 retrieval over sourced notes]
  R --> G[Gemini answers only from retrieved text]
  G --> U
```
The money math is plain, tested Python (`engine.py`). The AI never calculates money. It only understands questions and explains answers.

## Tech stack
Python, Flask, gunicorn, vanilla JavaScript, Three.js (3D), Web Speech API (voice in and out), Gemini API (optional), SQLite, Docker, Google Cloud Run.

## Run it
```
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
export GEMINI_API_KEY="your key"   # optional
python app.py                      # http://localhost:8080
python -m pytest -q                # 7 tests
```
Without a Gemini key, the planner works fully and chat answers come straight from the sources. Telugu, Tamil and Hindi chat questions need the key (they are translated before retrieval).

## Deploy to Google Cloud Run
```
PROJECT=your-gcp-project GEMINI_API_KEY="your key" ./deploy.sh
```

## Security
- Passwords hashed with scrypt, 5-attempt lockout, session cookies are HttpOnly, Secure and SameSite=Strict.
- Request-header check on every POST, strict Content-Security-Policy and other security headers.
- Input validation on every field, rate limiting, secrets only in environment variables, non-root container.

## Accessibility
Semantic landmarks, skip link, labelled controls, visible focus, keyboard-operable map controls, live regions for results, a reduce-motion switch that also follows the system setting. Not independently audited.

## Project structure
```
app.py        Flask API, security headers, auth
engine.py     net-income math and ranking
parser.py     crop, quantity and town extraction (4 languages)
rag.py        retrieval and grounded answers
data.py       mandi sample data, crop and town names
static/       index.html, style.css, app.js (UI, 3D map, speech)
tests/        pytest suite
deploy.sh     Cloud Run deployment
```

## Limitations (honest)
- **Prices are a dated sample**, labelled "Sample data" in the app. Live Agmarknet data is not connected yet; that is the next step.
- Transport, loading and spoilage rates are assumptions in `engine.py`.
- The knowledge base is 7 short paraphrased notes linking to official portals. Verify details at the source.
- Read-aloud uses the voices installed on the device. Telugu and Tamil text should be reviewed by native speakers.
- Accounts are stored in SQLite and reset when Cloud Run redeploys.

## Roadmap
Live Agmarknet prices, more crops and languages, storage and cold-chain advice, price-spike alerts, partnerships with farmer groups.
