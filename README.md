# Thailand Digital Market Twin: Macro-Calibrated Synthetic Consumer Population & Multinomial Logit Simulation

> **Master's Degree Research Proposal & Thesis Prototype**
> An official-statistics-calibrated synthetic consumer population ($N = 300,000$) and Multinomial Logit (MNL) discrete-choice simulation framework for the consumer market of Thailand (77 provinces, Thailand NSO macro-calibrated).

## 1. Research Motivation & System Architecture

Evaluating new consumer products, price elasticity, retail site viability, and communication stimuli prior to field deployment typically suffers from two extremes: either uncalibrated Large Language Model (LLM) persona role-play that hallucinates aggregate purchase rates, or costly field panels that are infeasible at early design stages.

This research prototype bridges macro-demographic fidelity and micro-econometric utility theory through a hybrid pipeline:

```text
Thailand NSO 77-Province Public Macro Aggregates + Localized Behavioral Priors
  -> Stratified Synthetic Consumer Population (N = 300,000)
  -> Multinomial Logit (MNL) Utility Model (Focal Offer vs. Competitors vs. Outside Option)
  -> Bounded LLM Qualitative Weak-Signal Extraction (Google Gemini API)
  -> Prior-Predictive Monte Carlo Interval Estimation (P10–P90)
  -> Dual-Scope Empirical Lineage Report (Calibration Scope vs. Validation Scope)
```

## 2. Core Methodological Principles

1. **Thailand NSO 77-Province Macro Calibration**: Demographic margins, household income tiers (`LOW` to `LUXURY`), household size, and regional expenditure multipliers are anchored to public aggregate releases from the National Statistical Office (NSO) of Thailand (`data_catalog/thailand_consumer_products_macro_v1.json` and `data_catalog/thailand_adm1_boundaries_v1.json`).
2. **Econometric Discrete Choice (MNL)**: Choice probabilities, price response curves, and implied willingness-to-pay (WTP) are computed analytically and via Monte Carlo draws over structured utility equations—never by averaging free-text LLM completions.
3. **Bounded LLM Weak Signals via Client-Supplied Credential**: Qualitative driver/barrier synthesis and grounded public evidence reading invoke the Google Gemini API using the researcher's own API credential (`X-AI-API-Key` HTTP header), ensuring reproducible inference isolation without altering core econometric identification.
4. **Orthogonal Calibration vs. Validation Disclosure**: Every simulation output explicitly distinguishes `calibration_scope` (official NSO macro demographics + localized expert choice priors) from `validation_scope` (parameters not yet fitted to private merchant transaction microdata).
5. **Trilingual Research Interface (`EN` · `ไทย` · `中文`)**: Built to support academic review in Thailand, English thesis defense, and bilingual comparative research.

---

## 3. Repository Structure

- `packages/simulation_core/` — Synthetic population generator, MNL discrete-choice engine, conditional logit estimation, and dual-scope calibration lineage.
- `packages/data_pipeline/` — Deterministic Thailand NSO snapshot pipeline and `robots.txt`-compliant public product metadata readers.
- `packages/market_config/` — Country configuration restricted strictly to Thailand (`TH`, 77 provinces, `THB`).
- `data_catalog/` — Versioned Thailand NSO macro distributions, 77-province ADM1 vector boundaries, and category benchmark panels (e.g., `pet_water_fountain_th_v1.json`).
- `apps/api/` — FastAPI simulation server (`POST /v1/studies`, `POST /v1/studies/{id}/runs` requiring `X-AI-API-Key`).
- `apps/web/` — Next.js static web interface (`EN` / `ไทย` / `中文`) with Thailand Baseline Case study and 5-step experimental design wizard.

---

## 4. Running the Simulation Engine Locally

### Backend API (`apps/api`)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r apps/api/requirements.txt

PYTHONPATH=apps/api:packages \
  DATABASE_URL=sqlite:////tmp/thailand_market_twin.db \
  JWT_SECRET_KEY=thailand-market-twin-research-dev \
  CORS_ALLOWED_ORIGINS=https://thailand-market-twin-academic.pages.dev,http://localhost:3000 \
  uvicorn app.main:app --app-dir apps/api --port 8080
```

### Frontend Web Workspace (`apps/web`)

```bash
cd apps/web
npm install
NEXT_PUBLIC_API_URL=http://127.0.0.1:8080 npm run dev
```

### Static Export for Cloudflare Pages

```bash
cd apps/web
npm run build
# Static assets are exported to apps/web/out
```
