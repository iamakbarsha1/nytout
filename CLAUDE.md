# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
# Root (Nx orchestrated)
pnpm dev              # Start web dev server
pnpm dev:api          # Start API dev server
pnpm dev:all          # Start web + API
pnpm build            # Build all packages
pnpm typecheck        # Type check all packages
pnpm lint             # Lint all packages
pnpm db:generate      # Generate Drizzle migrations
pnpm db:migrate       # Run migrations
pnpm db:studio        # Open Drizzle Studio

# Per-package
nx run web:dev        # Next.js dev (port 3000)
nx run api:dev        # Hono API dev (port 3001)
nx run web:typecheck  # Type check web only
nx run api:typecheck  # Type check API only
```

## Next.js 16 — Read Before Writing Code

This project uses **Next.js 16.2.7** which has breaking changes from training data. Before writing any Next.js code, read the relevant guide in `apps/web/node_modules/next/dist/docs/` (directories: `01-app`, `02-pages`, `03-architecture`). Heed deprecation notices.

## Architecture

**Monorepo**: Nx + pnpm workspaces

**Stack**: Hono + tRPC (API), Next.js 16 + React 19 (Web), Drizzle ORM + Neon Postgres + PostGIS (DB), Better Auth (Auth), Upstash Redis + BullMQ (Queue), Tailwind CSS 4 + shadcn/ui (UI)

**What it is**: Chennai late-night social discovery platform (venues, events, night rides). Mobile-first PWA, dark-first design.

### Monorepo Structure

```
apps/web/          # Next.js 16 consumer + admin app (Vercel)
apps/api/          # Hono + tRPC API server (Railway)
libs/shared/       # Types, validators (Zod), constants
libs/db/           # Drizzle schema, migrations, seed data
```

### Package Aliases

- `@nytout/shared` → `libs/shared/src/index.ts` (types + constants)
- `@nytout/db` → `libs/db/src/index.ts` (schema + client)
- `@/*` → `apps/web/src/*` (web-local alias)

### Web App (apps/web)

#### Routing
- `src/app/layout.tsx` — Root layout (Inter + Space Grotesk fonts, Providers wrapper, dark mode forced)
- `src/app/(main)/layout.tsx` — Main layout with sticky Header + BottomNav
- `src/app/(main)/page.tsx` — Home (trending venues, category scroller, night rides teaser)
- `src/app/(main)/explore/` — Venue discovery with filters
- `src/app/(main)/rides/` — Night car/bike cruising routes
- `src/app/(main)/events/` — Event listings
- `src/app/(main)/profile/` — User profile
- `src/app/(main)/search/` — Search with popular tags
- Planned: `(auth)/login`, `(auth)/onboarding`, `(admin)/*`

#### Data Layer
- Pages currently use **mock data inline** — tRPC integration pending
- React Query provider in `src/components/providers.tsx` (1min stale, no refetchOnWindowFocus)
- Types imported from `@nytout/shared`

#### Components
- `src/components/ui/` — shadcn/ui (base-nova style, RSC-enabled, lucide icons)
- `src/components/layout/` — Header, BottomNav (Framer Motion active indicator)
- `src/components/shared/` — OpenNowBadge, TrustBadges, CategoryScroller
- `src/components/venue/` — VenueCard
- `src/components/rides/` — RideCard

### API Server (apps/api)

- Hono app mounted with tRPC at `/api/trpc/*`
- tRPC routers: venue, event, booking, review, checkin, ride, user, search, notification, upload, admin
- SSE endpoint: `GET /api/sse/crowd/:venueId`
- Webhook: `POST /api/webhooks/razorpay`
- Better Auth mounted at `/api/auth/*`

### Database (libs/db)

- Drizzle ORM with Neon Postgres + PostGIS
- Tables: users, venues, events, bookings, reviews, checkins, night_routes, ride_events, bookmarks, crowd_snapshots, notifications, notification_preferences, push_subscriptions
- PostGIS geography(Point, 4326) for location data

### Shared Library (libs/shared)

- `src/types/` — Domain types split by entity (venue, event, booking, user, review, checkin, ride, notification, feed)
- `src/constants/` — categories, areas, vibes, config
- `src/validators/` — Zod schemas (planned)

### Styling

- **Dark-first**: Root `<html>` has `dark` class hardcoded
- **oklch color space** — primary = amber (oklch 0.82 0.17 75)
- Brand tokens: `--nyt-amber`, `--nyt-open`, `--nyt-closing`, `--nyt-closed`, `--nyt-surface`, `--nyt-surface-elevated`
- Fonts: `--font-sans` (Inter), `--font-heading` (Space Grotesk)
