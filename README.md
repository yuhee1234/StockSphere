# StockSphere

A production-ready template for a personal stock dashboard: Next.js + Tailwind web app, Node/Express TypeScript API, PostgreSQL (Timescale ready), Redis cache/queues, and a worker for price alerts. Dockerized with Nginx, seeded data, tests, and CI.

## Highlights
- Reusable monorepo with `web/` (Next.js) and `server/` (Express API)
- Portfolio + watchlist + alert rules
- Caching layer for quotes with Redis
- Background worker (BullMQ) to poll quotes and trigger alerts (email/log hook)
- Pluggable data providers (Finnhub or Alpha Vantage)
- Docker Compose for dev with hot-reload
- GitHub Actions CI for API and lint for web

## Quick start
```bash
git clone <repo>
cp .env.example .env
docker compose up --build
# Web:    http://localhost:8080
# API:    http://localhost:8080/api/health
```
Set `FINNHUB_API_KEY` or `ALPHAVANTAGE_API_KEY` in `.env`.

### Seed
```bash
docker compose exec db psql -U postgres -d stocksphere -f /docker-entrypoint-initdb.d/seed/seed.sql
```

## Folders
```
stocksphere/
  web/         # Next.js app
  server/      # TypeScript Express API
  worker/      # Alert worker (BullMQ)
  infra/       # Postgres schema + Nginx
  .github/     # CI
```

## Roadmap
- OAuth login (Clerk/Auth.js)
- News ingestion and embeddings for summaries
- Options chain + Greeks
- Backtesting playground
