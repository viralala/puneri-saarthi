# Cloud Run test deployment (pre-event)

A throwaway smoke test, **not** the hackathon prototype (that is built on 5 Dec). It proves, before build day:

1. The Google Cloud project can deploy to Cloud Run and serve a public URL.
2. Camera and mic permissions work over HTTPS on a phone.
3. A real Gemini API call works server-side with the key kept out of the browser.

**Test URL:** _pending (added after first deploy)_

## Deploy (PowerShell, from this folder)

One-time setup (billing or the GDG Cloud credits must be linked to the project first):

```powershell
gcloud config set project YOUR_PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
```

Deploy (no Dockerfile needed, Cloud Run builds the Node app from source):

```powershell
gcloud run deploy puneri-saarthi-test --source . --region asia-south1 --allow-unauthenticated --set-env-vars GEMINI_API_KEY=YOUR_KEY
```

Then open the printed `https://…run.app` URL on a phone over mobile data and tap all three tests.

If you get a 403:

```powershell
gcloud run services add-iam-policy-binding puneri-saarthi-test --region asia-south1 --member=allUsers --role=roles/run.invoker
```

## Run locally

```powershell
$env:GEMINI_API_KEY="YOUR_KEY"; node server.js
```

Open http://localhost:8080. Endpoints: `/` test page, `/healthz`, `/api/gemini-ping`. Set `GEMINI_MODEL` to override the model.
