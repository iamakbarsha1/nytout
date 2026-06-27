# NytOut — Roadmap & Build Phases

## Status Overview (Jun 28 2026)

```
Phase 1: Monorepo scaffold    [DONE]   Nx + pnpm, 88 source files, web build passes
Phase 2: Database layer       [DONE]   14 Drizzle tables, PostGIS, all indexes, relations
Phase 3: API scaffold         [DONE]   Hono + 11 tRPC routers (stubs), middleware, SSE/webhook
Phase 4: Wire tRPC to DB      [TODO]   Service layer — venue, event, search first
Phase 5: BullMQ workers       [TODO]   image, email, notification, crowd density
Phase 6: Web integration      [TODO]   tRPC client, auth pages, booking flow, admin
Phase 7: Infrastructure       [TODO]   Neon setup, Upstash, S3, SES, Razorpay, deploy
Phase 8: Testing              [TODO]   Vitest, Supertest, Playwright E2E
```

---

## Phase 1 — Monorepo Scaffold (DONE)

- Nx + pnpm workspaces initialized
- `apps/web` (Next.js 16), `apps/api` (Hono), `libs/shared`, `libs/db` created
- File migration from original single-app structure
- Import rewiring for `@nytout/shared`, `@nytout/db`, `@/*` aliases
- Web build: all 7 routes compile, zero TS errors

---

## Phase 2 — Database Layer (DONE)

- 14 Drizzle tables defined in `libs/db/src/schema/`
- PostGIS `geography(Point, 4326)` on venues for geo queries
- All indexes: spatial GIST, foreign keys, composite indexes
- Drizzle relations defined
- `is_venue_open()` timezone-aware DB function
- Migration files generated (not yet run against Neon — Phase 7)

---

## Phase 3 — API Scaffold (DONE)

- Hono app at `apps/api/src/index.ts`
- tRPC mounted at `/api/trpc/*` (11 routers — all stub implementations)
- Better Auth at `/api/auth/*`
- Middleware: CORS, rate limiting, request logging
- SSE endpoint: `GET /api/sse/crowd/:venueId`
- Razorpay webhook: `POST /api/webhooks/razorpay`

**tRPC Routers (stubs)**: venue, event, booking, review, checkin, ride, user, search, notification, upload, admin

---

## Phase 4 — Wire tRPC to DB (NEXT)

**Priority order**: venue → event → search → user → checkin → review → booking → ride → admin

### Venue Router
- `venue.list` — PostGIS near-me query, open-now filter, pagination
- `venue.bySlug` — full detail with reviews, dishes, checkins
- `venue.create` / `venue.update` — admin + owner
- `venue.bookmark` / `venue.unbookmark`

### Event Router
- `event.list` — filter by date, category, area
- `event.bySlug` — full detail
- `event.rsvp` — interested / going

### Search Router
- Full-text search across venues + events + reviews
- PostgreSQL `tsvector`/`tsquery`
- Combined with PostGIS for "near me" ranked results

### Service Layer Pattern
```
apps/api/src/
  routers/venue.ts       # tRPC router — input validation, auth checks
  services/venue.ts      # Business logic — DB queries, aggregations
  db/queries/venue.ts    # Drizzle queries — reusable, typed
```

---

## Phase 5 — BullMQ Workers

Workers run alongside the API server (or as separate process).

| Worker | Trigger | Job |
|--------|---------|-----|
| `image-worker` | Venue/review photo upload | Resize → WebP/AVIF → S3 upload |
| `email-worker` | Booking confirmed/cancelled | SES template email |
| `notification-worker` | Booking reminder, review prompt | WhatsApp (Gupshup) + Web Push |
| `crowd-worker` | Cron every 15 min | Snapshot check-in counts → crowd_snapshots |

---

## Phase 6 — Web Integration

### Auth Pages
- `/login` — Google OAuth + phone OTP (Better Auth client)
- `/onboarding` — preferred areas, food preferences

### tRPC Client
- Set up `@trpc/react-query` client in `src/lib/trpc.ts`
- Replace all mock data with real tRPC queries
- Add React Query loading/error states (skeleton UI)

### Core Flows
1. **Explore page** — real venue list with filters (open now, cuisine, area, vibe)
2. **Venue detail** — photos, reviews, trust badges, "Book a Table" (WhatsApp redirect MVP)
3. **Events page** — real event list, RSVP
4. **Search** — full-text + geo search
5. **Profile** — bookmarks, reviews, settings

### Booking Flow (MVP = WhatsApp redirect)
- "Book a Table" → `https://wa.me/91XXXXXXXXXX?text=...` deeplink
- In-app booking + Razorpay = Phase 6.5

### Admin
- Venue management (CRUD)
- Event creation
- User management
- Protected by Better Auth admin role

---

## Phase 7 — Infrastructure

### Neon Database
- Create Neon project (ap-south-1 region for Chennai)
- Run Drizzle migrations: `pnpm db:migrate`
- Seed 10 real Chennai venues (Triplicane, Royapettah, Anna Nagar)
- Connection string in env vars

### Upstash Redis
- Create Upstash database
- `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` in env vars
- BullMQ workers connect

### S3-Compatible Storage
- Create bucket (AWS S3 or Cloudflare R2)
- Upload policy for venue photos, user avatars
- CloudFront/R2 CDN for fast delivery

### SES
- Verify sending domain
- Create email templates (booking confirmation, reminder)

### Razorpay
- Create account, complete KYC
- Apply for Razorpay Route (split payments)
- Test payment flow end-to-end

### Deploy
- **Web**: Vercel — connect GitHub, set env vars, auto-deploy from `main`
- **API**: Railway — Docker or Node buildpack, set env vars
- Custom domain: `nytout.in`

---

## Phase 8 — Testing

### Unit Tests (Vitest)
- `is_venue_open()` logic — all edge cases (overnight, closed day, holiday)
- `formatPrice()` — currency formatting
- Zod schema validators in `@nytout/shared`

### Integration Tests (Supertest)
- Venue search API — filters, pagination, geo
- Booking creation + payment webhook
- Auth middleware

### E2E Tests (Playwright)
- Search → view venue → "Book a Table" → WhatsApp opens
- Browse events → RSVP → confirmation
- Leave review with photo upload

---

## Feature Build Order (within Phase 6)

Scoring from PROJECT-PART5 feature matrix, adapted for current stack:

| Feature | Score | Status |
|---------|-------|--------|
| Open Now filter (PostGIS + is_venue_open) | 20 | Phase 4 DB |
| Venue list + map | 15 | Phase 6 |
| Venue detail page | 15 | Phase 6 |
| Search | 16 | Phase 4 DB |
| User reviews | 15 | Phase 6 |
| Book a Table (WhatsApp redirect) | 25 | Phase 6 (easy) |
| Tonight's Vibe feed | 12 | Phase 6 |
| Check-ins | 12 | Phase 6 |
| Event listings | 12 | Phase 6 |
| In-app booking + Razorpay | 10 | Phase 6.5 |
| Venue dashboard | 8 | Phase 6.5 |
| AI evening planner | 6 | Post-MVP |
| Night Rides full feature | 8 | Phase 6 partial |

---

## Next Session Prompt

```
Wire tRPC routers to Drizzle DB — implement venue, event, and search service layers.
Set up Neon DB, run initial migration, seed 10 Chennai venues.
Start with: apps/api/src/routers/venue.ts + apps/api/src/services/venue.ts
```
