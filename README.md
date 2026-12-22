# Thailand Digital Market Twin — Academic Research Edition

> **Master's Degree Research Proposal & Prototype System**
> An official-statistics-calibrated synthetic consumer population and Multinomial Logit (MNL) discrete-choice simulation framework for Thailand (`TH`, 77 provinces, NSO macro-calibrated).

## Scope & Design (Academic Edition)

1. **Single-Country Focus (Thailand Only)**: Uses Thailand National Statistical Office (NSO) macro demographic and household income distributions across all 77 provinces (`thailand_consumer_products_macro_v1.json` + `thailand_adm1_boundaries_v1.json`). All non-Thailand commercial country modules have been removed.
2. **Non-Commercial / Zero Billing**: All subscription, credit recharge, and payment paywalls have been removed.
3. **Mandatory Bring-Your-Own-Key (BYOK) AI Gate**: Running a simulation requires the user/reviewer to supply their own Gemini API Key (`X-AI-API-Key` header in `apps/api/app/main.py`, entered in Step 5 of the web wizard).

---

## Deploying to Cloudflare Pages (No Custom Domain Required)

1. **Create a new standalone GitHub repository** (e.g., `thailand-market-twin-academic`) and push this folder:
   ```bash
   git add .
   git commit -m "Initial academic edition: Thailand-only, zero-billing, BYOK API key gate"
   git remote add origin https://github.com/<your-username>/thailand-market-twin-academic.git
   git push -u origin main
   ```
2. **Connect to Cloudflare Pages**:
   - Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
   - Select `thailand-market-twin-academic`.
   - **Build command**: `cd apps/web && npm ci && npm run build`
   - **Build output directory**: `apps/web/out`
   - **Environment variables** (optional): `NEXT_PUBLIC_API_URL=https://<your-backend-tunnel-url>`
   - Deploy! Cloudflare will assign a free `https://thailand-market-twin-academic.pages.dev` URL with **no custom domain binding required**.

---

## Running the Academic Backend Locally (e.g., Chiang Mai Mac mini M4)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r apps/api/requirements.txt

PYTHONPATH=apps/api:packages \
  DATABASE_URL=sqlite:////tmp/thailand_academic.db \
  JWT_SECRET_KEY=academic-research-secret-key \
  CORS_ALLOWED_ORIGINS=https://thailand-market-twin-academic.pages.dev,http://localhost:3000 \
  uvicorn app.main:app --app-dir apps/api --port 8080
```
