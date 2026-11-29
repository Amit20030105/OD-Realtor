# OD Realtor Group — Backend API

Standalone Express 5 + TypeScript + MongoDB REST API powering **OD Realtor** (Developer Luxury) and **OD Realtors** (Open Marketplace).

## Setup

```bash
cp .env.example .env
npm install
```

## Scripts

- `npm run dev` — Start development server (`src/index.ts`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server (`dist/index.js`)
- `npm test` — Run security, auth, and API integration tests (`src/scripts/test-api.ts`)
- `npm run seed` — Seed initial sample inventory & admin user

## Branching Workflow

- **`staging`** — Active development & testing branch. All new commits and PRs go here first.
- **`main`** — Protected production release branch. Only merge after `staging` CI (`npm audit`, `npm run build`, `npm test`) passes.
