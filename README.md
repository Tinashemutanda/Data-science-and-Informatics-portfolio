# Data Science & Informatics portfolio

A full-stack starter with Next.js, Tailwind, Motion, Three.js, FastAPI, PostgreSQL, Alembic, scikit-learn, PyTorch, Plotly, D3, and an optional Streamlit explorer.

## Start with Docker

```bash
cp infra/.env.example .env
docker compose up --build -d
docker compose exec api alembic upgrade head
```

Open http://localhost:3000 (frontend) and http://localhost:8000/docs (API).

The project list starts empty on purpose. Create and publish only real projects. Example SQL after connecting to the database:

```sql
INSERT INTO projects (slug,title,summary,methods,published)
VALUES ('iris-classification-lab','Iris classification lab',
'An educational, reproducible classification experiment using the Iris dataset.',
'["scikit-learn","FastAPI","Plotly"]'::json,true);
```

## Train the deterministic artifact

From repository root with Python dependencies installed:

```bash
PYTHONPATH=. python -m ml.train
```

The API will retrain the same seeded logistic regression model at first request if the artifact is absent. The optional PyTorch module is an *untrained architecture example* and is not exposed as a meaningful predictive model.

## Local development without Docker for app processes

Start PostgreSQL using `docker compose up -d db`. In a Python virtual environment, install `backend/requirements.txt`. From repository root:

```bash
export PYTHONPATH=.:backend
cd backend
alembic upgrade head
uvicorn app.main:app --reload
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

For Streamlit:

```bash
pip install -r streamlit_apps/requirements.txt
streamlit run streamlit_apps/explorer.py
```

## Deploy

- Vercel: set root directory to `frontend`; set `NEXT_PUBLIC_API_URL` to the HTTPS backend URL; redeploy when this variable changes because it is baked into the client bundle.
- Container host: deploy the backend Dockerfile from the repository root, configure `DATABASE_URL` and `CORS_ORIGINS` (the actual Vercel domain), and run `alembic upgrade head` as a release step.
- PostgreSQL: use a managed database, TLS, backups, and separate production credentials. Never expose the database directly to the browser.
- Do not deploy with sample credentials. Add auth and rate limits before opening write/admin endpoints to the public. Avoid logging personal or sensitive prediction inputs.

## Data flow

Browser -> FastAPI `/api/ml/predict` -> validated Pydantic input -> scikit-learn -> JSON response -> Plotly chart. Prediction summaries and timing are recorded in PostgreSQL. D3 histogram reads aggregated data from `/api/stats/distribution`. Projects are read from PostgreSQL. Three.js is dynamically imported and disposed on unmount.

## Customize

Replace the generic student copy, `hello@example.com`, and generic GitHub link before publishing. Add only verified projects, education, CV, and outcomes. The initial Iris demo is explicitly educational, not an internship case study or production model.
