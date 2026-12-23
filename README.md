# ServiceFlow

Multi-tenant SaaS platform for service businesses.

## Local setup

```bash
npm install
cp .env.example .env
docker compose up -d
npm run dev:api
npm run dev:web
```

The root `.env` is the single source of database settings: both `compose.yaml` and the API read it. If `apps/api/.env` exists, its values override the root ones for the API.

Postgres applies `POSTGRES_USER`, `POSTGRES_PASSWORD` and `POSTGRES_DB` only when it creates the database volume. Changing them later does not change an existing database.
