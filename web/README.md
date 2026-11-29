# OD Realtor Group — Frontend Web App

Standalone Next.js 16 (App Router) + React 19 + Tailwind CSS v4 frontend serving both **OD Realtor** (`/realtor`) and **OD Realtors** (`/realtors`) from a unified Dual Gateway (`/`).

## Setup

```bash
cp .env.example .env.local
npm install
```

## Scripts

- `npm run dev` — Start development server (`http://localhost:3000`)
- `npm run build` — Build production bundle
- `npm start` — Start production Next.js server
- `npm test` — Run frontend security, routing, and config verification (`scripts/test-frontend.mjs`)

## Branching Workflow

- **`staging`** — Active development & testing branch. All new commits and PRs go here first.
- **`main`** — Protected production release branch. Only merge after `staging` CI (`npm audit`, `npx tsc --noEmit`, `npm run build`, `npm test`) passes.
