# NytOut — Docs Index

Chennai late-night social discovery platform. Mobile-first PWA, dark-first design.

## Quick Links

| Doc | What's in it |
|-----|-------------|
| [product.md](product.md) | Problem, personas, features, UX principles |
| [architecture.md](architecture.md) | Tech stack, monorepo structure, ADRs |
| [roadmap.md](roadmap.md) | Build phases, current status, what's next |
| [monetization.md](monetization.md) | Revenue streams, pricing tiers, cost breakdown |
| [expansion.md](expansion.md) | City launch playbook, global payments, i18n |

## Current State (as of Jun 28 2026)

**Branch**: `dev` | **GitHub**: `git@github.com-personal:iamakbarsha1/nytout.git`

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1: Monorepo scaffold | Done | Nx + pnpm, 88 source files |
| Phase 2: Database layer | Done | 14 Drizzle tables, PostGIS, all indexes |
| Phase 3: API scaffold | Done | Hono + 11 tRPC routers (stubs), middleware, SSE/webhook |
| Web build | Passing | All 7 routes compile, zero TS errors |
| Phase 4: Wire tRPC to DB | Pending | Service layer implementations |
| Phase 5: BullMQ workers | Pending | image, email, notification, crowd density |
| Phase 6: Web integration | Pending | tRPC client, auth pages, booking flow, admin |
| Phase 7: Infrastructure | Pending | Neon DB, Upstash Redis, S3, SES, Razorpay, deploy |
| Phase 8: Testing | Pending | Vitest, Supertest, Playwright |

## Key Commands

```bash
pnpm dev          # Next.js web (port 3000)
pnpm dev:api      # Hono API (port 3001)
pnpm dev:all      # Both
pnpm build        # Build all
pnpm typecheck    # Type check all
pnpm db:generate  # Drizzle migrations
pnpm db:migrate   # Run migrations
pnpm db:studio    # Drizzle Studio
```

## Detailed Original Plans

The `PROJECT-PART*.md` files at root contain the full original blueprint:
- `PROJECT-PART1.md` — Problem, personas, full feature list
- `PROJECT-PART2.md` — Original tech design (Supabase-based, superseded by current stack)
- `PROJECT-PART3.md` — Build phases, MVP sprint plan, launch strategy
- `PROJECT-PART4.md` — Global expansion, multi-currency, localization
- `PROJECT-PART5.md` — Feature engineering, pain-point-to-feature map, build methodology
