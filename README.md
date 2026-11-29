# OD Realtor Group (OD Realtor & OD Realtors)

> **Odisha's Dual-Brand Real Estate Platform**
> Built with Next.js 16 (App Router), Express 5, TypeScript, MongoDB, and Tailwind CSS v4.

---

## Brand Separation Architecture

| Brand | Route | Target Audience | Inventory Model | Color Identity |
| :--- | :--- | :--- | :--- | :--- |
| **OD Realtor** | `/realtor` | Luxury homebuyers, NRIs, Investors | Curated developer inventory, zero brokerage, RERA-certified | Emerald Forest (`#1B5E35`) + Gold (`#C9A84C`) |
| **OD Realtors** | `/realtors` | Open community sellers, buyers, brokers | Peer-to-peer marketplace with admin verification | Forest Green (`#16A34A`) |

---

## Environment Variables Setup

Copy the example templates before starting locally or deploying:

### 1. Backend (`backend/.env`)
```bash
cd backend
cp .env.example .env
```

### 2. Frontend (`web/.env.local`)
```bash
cd web
cp .env.example .env.local
```

Key frontend routing variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_REALTOR_DOMAIN=http://localhost:3000
NEXT_PUBLIC_REALTORS_DOMAIN=http://localhost:3000
```

---

## Running & Testing Locally

```bash
# Install all dependencies
npm run install:all

# Development servers
npm run dev:backend   # Express API on http://localhost:5000
npm run dev:web       # Next.js Web on http://localhost:3000

# Automated security & integration tests
npm test
```

---

## Git Workflow (`staging` ➔ `main`)

- **`staging`** — Active development and QA environment. All new features and fixes are committed here first.
- **`main`** — Protected production release branch. Changes merge from `staging` into `main` only after CI (`npm audit`, build, and `npm test`) passes and is approved.
