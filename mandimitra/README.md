# MandiMitra
Build 2036, track: The Rise of New India. Problem: farmers in Indore and MP sell at the nearest mandi without knowing prices elsewhere, and lose income.

Languages: English, Hindi, Telugu, Tamil (UI, voice input, typed input). Grounded chat in non-English languages needs GEMINI_API_KEY.
Run: `pip install -r requirements.txt && python app.py` then open http://localhost:8080
Test: `python -m pytest -q`
Deploy: `PROJECT=your-project GEMINI_API_KEY=... ./deploy.sh`

## Limits (honest)
- Prices are a dated SAMPLE, labelled in the UI. Live Agmarknet data is not connected yet.
- Transport, loading and spoilage rates are stated assumptions in engine.py.
- RAG corpus is 7 short paraphrased notes linking to official portals; verify details at the source.
- Telugu and Tamil text and town spellings should be reviewed by a native speaker.
- Accounts use SQLite; on Cloud Run they reset on redeploy.
