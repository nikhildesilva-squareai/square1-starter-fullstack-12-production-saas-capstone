# Production SaaS (Capstone) — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 12.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P12 — Production SaaS Capstone

Build a production-ready SaaS survey platform with Supabase authentication, Stripe subscription billing, survey creation, response collection, and real-time analytics.

## Getting Started

```bash
npm install
cp .env.example .env   # fill in Supabase + Stripe credentials
npm run dev             # http://localhost:3000
npm test                # run contract tests
```

## Project Structure

```
src/
  app/
    page.js             # Landing / dashboard page
  lib/
    supabase.js         # Supabase client configuration
    billing.js          # Stripe subscription management
    surveys.js          # Survey CRUD operations
    responses.js        # Response collection + analytics
tests/
  saas.test.js          # Contract tests
```
