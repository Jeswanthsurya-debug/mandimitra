#!/usr/bin/env bash
# Usage: PROJECT=your-gcp-project GEMINI_API_KEY=your-key ./deploy.sh
set -euo pipefail
: "${PROJECT:?set PROJECT}"; : "${GEMINI_API_KEY:?set GEMINI_API_KEY}"
REGION="${REGION:-asia-south1}"
gcloud config set project "$PROJECT"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com
printf '%s' "$GEMINI_API_KEY" | gcloud secrets create gemini-key --data-file=- 2>/dev/null \
  || printf '%s' "$GEMINI_API_KEY" | gcloud secrets versions add gemini-key --data-file=-
SA="$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')-compute@developer.gserviceaccount.com"
gcloud secrets add-iam-policy-binding gemini-key --member="serviceAccount:$SA" --role=roles/secretmanager.secretAccessor >/dev/null
gcloud run deploy mandimitra --source . --region "$REGION" --allow-unauthenticated \
  --set-secrets GEMINI_API_KEY=gemini-key:latest \
  --set-env-vars "SECRET_KEY=$(python3 -c 'import secrets;print(secrets.token_hex(32))')" \
  --min-instances 1 --max-instances 1 --cpu-boost
