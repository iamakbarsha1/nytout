# NytOut — Architecture

## Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Monorepo | Nx + pnpm workspaces | Task orchestration, build caching, shared libs |
| API | Hono + tRPC | Lightweight, type-safe end-to-end RPC |
| Web | Next.js 16 + React 19 | SSR, App Router, PWA, SEO |
| Database | Drizzle ORM + Neon Postgres + PostGIS | Type-safe ORM, serverless Postgres, geo queries |
| Auth | Better Auth | Sessions, Google OAuth, phone OTP |
| Queue | Upstash Redis + BullMQ | Durable job queues (image resize, email, notifications) |
| UI | Tailwind CSS 4 + shadcn/ui | Dark-first design system, mobile-first |
| Payments | Razorpay | UPI-native, Route for splits, subscriptions |
| Storage | S3-compatible | Venue photos, user uploads, menus |
| Email | SES | Transactional email |
| Messaging | Gupshup WhatsApp | Booking confirmations, reminders |
| Analytics | PostHog | Funnels, session replay, feature flags |
| Deploy | Vercel (web) + Railway (API) | Zero-config, preview deployments |

> NOTE: Original blueprint (PROJECT-PART2.md) planned Supabase. Actual build uses
> Hono+tRPC+Neon+Better Auth. Supabase docs in PART2 are superseded.

---

## Monorepo Structure

```
nytout/
  apps/
    web/           # Next.js 16 consumer + admin PWA (deploys to Vercel)
    api/           # Hono + tRPC API server (deploys to Railway, port 3001)
  libs/
    shared/        # @nytout/shared — types, Zod validators, constants
    db/            # @nytout/db — Drizzle schema, migrations, seed
  tools/           # Nx executors / custom tooling
  docs/            # Project documentation (this folder)
```

### Package Aliases

| Alias | Points to | Contains |
|-------|----------|----------|
| `@nytout/shared` | `libs/shared/src/index.ts` | Domain types, constants, Zod schemas |
| `@nytout/db` | `libs/db/src/index.ts` | Drizzle schema, DB client, migrations |
| `@/*` | `apps/web/src/*` | Web-local alias |

---

## Web App (`apps/web`)

### Routing (Next.js App Router)

```
src/app/
  layout.tsx               # Root layout — Inter + Space Grotesk, Providers, dark mode forced
  (main)/
    layout.tsx             # Sticky Header + BottomNav
    page.tsx               # Home — trending venues, category scroller, night rides teaser
    explore/page.tsx       # Venue discovery with filters
    rides/page.tsx         # Night car/bike cruising routes
    events/page.tsx        # Event listings
    profile/page.tsx       # User profile
    search/page.tsx        # Search with popular tags
  (auth)/                  # Planned: login, onboarding
  (admin)/                 # Planned: admin dashboard
```

### Data Layer

- Pages use **mock data inline** — tRPC integration pending (Phase 6)
- React Query provider: `src/components/providers.tsx` (1min stale, no refetchOnWindowFocus)
- Types from `@nytout/shared`

### Styling

- **Dark-first**: root `<html>` has `dark` class hardcoded
- **oklch color space** — primary = amber (oklch 0.82 0.17 75)
- Brand tokens: `--nyt-amber`, `--nyt-open`, `--nyt-closing`, `--nyt-closed`, `--nyt-surface`, `--nyt-surface-elevated`
- Fonts: `--font-sans` (Inter), `--font-heading` (Space Grotesk)

### Components

```
src/components/
  ui/              # shadcn/ui (base-nova style, RSC-enabled, lucide icons)
  layout/          # Header, BottomNav (Framer Motion active indicator)
  shared/          # OpenNowBadge, TrustBadges, CategoryScroller
  venue/           # VenueCard
  rides/           # RideCard
```

---

## API Server (`apps/api`)

### Routes

| Path | Description |
|------|------------|
| `POST /api/trpc/*` | tRPC router (all mutations) |
| `GET /api/trpc/*` | tRPC router (all queries) |
| `GET /api/sse/crowd/:venueId` | Server-sent events for real-time crowd density |
| `POST /api/webhooks/razorpay` | Payment webhook handler |
| `/api/auth/*` | Better Auth endpoints |

### tRPC Routers (11 total, currently stubs)

`venue`, `event`, `booking`, `review`, `checkin`, `ride`, `user`, `search`, `notification`, `upload`, `admin`

---

## Database (`libs/db`)

### Tables (14)

| Table | Purpose |
|-------|---------|
| `users` | User profiles, preferences, lifestyle settings |
| `venues` | Venue listings with PostGIS geography, trust badges, subscription tier |
| `events` | Events with location, capacity, booking type |
| `bookings` | Table + event bookings with Razorpay payment tracking |
| `reviews` | Multi-dimensional ratings (food, ambiance, service, safety) |
| `checkins` | Real-time crowd signal for "Tonight's Vibe" feed |
| `night_routes` | Curated night driving routes |
| `ride_events` | Community group rides |
| `bookmarks` | User-saved venues |
| `crowd_snapshots` | Periodic crowd density snapshots |
| `notifications` | User notification inbox |
| `notification_preferences` | Per-user notification settings |
| `push_subscriptions` | Web Push API subscriptions |
| *(venue_dishes)* | Community-voted top dishes per venue |

### Key Design Decisions

- **PostGIS** `geography(Point, 4326)` on `venues.location` — enables fast "near me" queries with `ST_DWithin`
- **JSONB `operating_hours`** — flexible per-day schedule, handles overnight (`close < open`)
- **`is_venue_open()` DB function** — timezone-aware, query-time open/closed check
- **Drizzle ORM** — type-safe, migrations as SQL files in `libs/db/src/migrations/`

---

## Architecture Decision Records

### ADR-001: Nx Monorepo over separate repos

**Decision**: Single Nx + pnpm workspaces monorepo.

**Rationale**:
- Shared types between API and web with zero duplication (`@nytout/shared`)
- Shared DB client and schema (`@nytout/db`)
- Single `pnpm install`, coordinated builds
- Type errors surface across package boundaries at build time

**Tradeoffs**: Slightly more upfront setup. Worth it for a full-stack project where API+web+DB share many types.

---

### ADR-002: Hono + tRPC over Next.js API routes

**Decision**: Separate Hono API server with tRPC, deployed to Railway.

**Rationale**:
- API is independently deployable and scalable
- tRPC gives end-to-end type safety without code generation
- Hono is fast, minimal, and works well on Railway/Node
- SSE and WebSocket support easier in dedicated server
- Next.js API routes are fine for small projects; separate API is better for scale

**Tradeoffs**: Two deployments instead of one. Railway adds ~$5/month at low traffic.

---

### ADR-003: Neon + Drizzle over Supabase

**Decision**: Neon Postgres (serverless) + Drizzle ORM instead of Supabase.

**Rationale**:
- Neon is pure Postgres — no vendor lock-in on auth, storage, realtime
- Drizzle is type-safe, generates clean SQL, migrations are plain `.sql` files
- Better Auth handles auth without coupling to DB provider
- Upstash Redis + BullMQ handles realtime/queuing better than Supabase Realtime for queued jobs
- Neon has branching — good for dev/staging environments

**Tradeoffs**: More services to wire up vs Supabase's batteries-included approach. Justified by flexibility.

---

### ADR-004: Better Auth over NextAuth / Clerk

**Decision**: Better Auth for authentication.

**Rationale**:
- Works with any backend (Hono, not just Next.js)
- Session-based with Drizzle adapter — sessions stored in same Postgres DB
- Google OAuth + phone OTP supported
- No per-MAU pricing (unlike Clerk)

---

### ADR-005: BullMQ + Upstash Redis for job queues

**Decision**: BullMQ for background jobs backed by Upstash Redis.

**Rationale**:
- Image resizing, email sending, WhatsApp notifications, crowd density snapshots — all async
- BullMQ is battle-tested, supports retries, delays, concurrency
- Upstash Redis is serverless — pay-per-use, no idle cost
- Alternative (Supabase Edge Functions) lacks retry logic and scheduling

**Workers planned**:
- `image-worker` — resize + upload to S3
- `email-worker` — SES transactional email
- `notification-worker` — WhatsApp + push notifications
- `crowd-worker` — periodic crowd density snapshot
