# NytOut — Project Blueprint PART 2
# Technical Architecture, Database, APIs, Tech Stack

---

## 1. TECH STACK — WHAT & WHY

### Frontend: Next.js 15 (App Router) + Tailwind CSS + PWA

**Why Next.js 15:**
- Server-side rendering → fast first load, good SEO (people Google "late night food Chennai")
- App Router → layouts, parallel routes, server components
- PWA capability → installable on phone without app store. Users add to home screen
- React 19 → latest hooks, server actions, optimistic updates
- YOU already know Next.js (from finledger) → zero learning curve

**Why PWA over Native App:**
- No app store approval needed (launch in days, not weeks)
- Works on Android + iOS from single codebase
- Installable: "Add to Home Screen" prompt
- Offline support via service worker (cached venue data)
- Push notifications via Web Push API
- Cost: ₹0 (vs ₹8,000/year Apple Developer + ₹2,000 Google Play)
- When to go native: after 10K+ users, if PWA limits hit (camera, GPS background)

**Why Tailwind CSS:**
- Rapid UI development, consistent design system
- Mobile-first responsive by default
- shadcn/ui components → polished UI without custom CSS

**Key Libraries:**
- `next-pwa` — PWA setup with service worker
- `shadcn/ui` — UI component library (cards, sheets, dialogs, tabs)
- `framer-motion` — smooth animations (card transitions, page slides)
- `react-hook-form` + `zod` — form validation (reviews, booking)
- `@tanstack/react-query` — server state management, caching
- `nuqs` — URL-based state for filters (shareable filtered views)
- `date-fns` — date/time formatting (prayer times, event dates)
- `embla-carousel` — photo carousels on venue pages

### Backend: Supabase

**Why Supabase:**
- PostgreSQL under the hood → real database, real queries, full SQL power
- Built-in Auth → Google login, phone OTP, email — zero custom auth code
- Row Level Security (RLS) → venue owners see only their data
- Realtime subscriptions → live "Tonight's Vibe" feed updates
- Storage → user-uploaded photos, venue menus (PDFs)
- Edge Functions (Deno) → serverless API endpoints
- PostGIS extension → geospatial queries ("venues within 5km of me")
- Free tier: 500MB DB, 1GB storage, 50K auth users → enough for MVP
- Cost at scale: $25/month (Pro) handles 100K+ users

**What Supabase Replaces:**
- Custom auth system → Supabase Auth
- Express/Fastify API → Supabase Edge Functions + direct client queries
- Separate database hosting → included
- File storage (S3) → Supabase Storage
- Realtime server (Socket.io) → Supabase Realtime
- Push notification queue → Supabase + Edge Functions

### Maps: Google Maps Platform

**APIs Used:**
- Maps JavaScript API → interactive map on venue discovery page
- Places API → autocomplete for search, place details
- Geocoding API → convert addresses to lat/lng for storage
- Directions API → "how to get there" from user location
- Distance Matrix API → calculate distance/time to venues

**Cost:**
- $200/month free credit from Google
- ~$7 per 1,000 map loads, ~$17 per 1,000 Places API calls
- At 5K monthly users with ~10 map loads each = ~$350/month
- Optimize: cache venue coordinates, lazy-load map, use static maps for list view

**Alternative (if cost is concern):**
- Mapbox → similar features, slightly cheaper at scale
- OpenStreetMap + Leaflet → free but less polished, no Places API

### Payments: Razorpay

**Why Razorpay:**
- UPI native (critical for India)
- 2% transaction fee (standard)
- Razorpay Route → split payments (your commission auto-deducted, rest goes to venue)
- Subscription billing → for venue SaaS subscriptions
- Payment links → shareable booking payment links via WhatsApp
- KYC: Aadhaar + PAN + bank account. Takes 2-3 days.

**Payment Flows:**
1. Table booking deposit → user pays ₹200 → ₹170 to venue, ₹30 to you (15%)
2. Event ticket → user pays ₹499 → ₹424 to organizer, ₹75 to you (15%)
3. Venue subscription → venue pays ₹999/month recurring
4. Experience package → user pays ₹999 → you keep 20% (₹200), rest split among venues

### WhatsApp Integration: Gupshup API

**Why Gupshup:**
- Official WhatsApp Business API partner in India
- Template messages (booking confirmations, reminders)
- Interactive messages (buttons, lists)
- Cost: ~₹0.50-0.88 per message (Meta's conversation pricing)

**Use Cases:**
- Booking confirmation → "Your table at XYZ is confirmed for 8 PM, party of 4"
- Reminder → "Your reservation is in 2 hours. Tap to get directions"
- Review prompt → "How was your visit to XYZ? Tap to rate" (24 hours after booking)
- Venue marketing → venue sends weekly specials to opted-in customers
- Event reminders → "Comedy show tonight at 8 PM. Your ticket: [QR]"

**MVP Shortcut:**
Before API integration, just use WhatsApp deeplinks:
`https://wa.me/91XXXXXXXXXX?text=Hi, I'd like to book a table for 4 at 9 PM tonight`
This opens WhatsApp with pre-filled message. Zero API cost. Works immediately.

### AI: Claude API (Anthropic)

**Use Cases:**
- "Plan my evening" → user describes vibe, AI generates venue + activity plan
- Review summarization → "50 reviews say: great biryani, slow service, cozy ambiance"
- Smart search → natural language: "romantic spot near beach open late" → structured query
- Content generation → auto-generate venue descriptions from photos + menu

**Model Choice:**
- Claude Haiku 4.5 for fast, cheap responses (search, summaries): ~$0.25/1M input tokens
- Claude Sonnet 4.6 for complex planning (evening planner): ~$3/1M input tokens
- Expected cost: ~₹2,000-5,000/month at 5K users

### Media: Cloudinary

**Why:**
- Auto-optimize images (WebP, AVIF) → faster load
- Auto-resize for different views (thumbnail, card, full)
- CDN delivery → fast globally
- Free tier: 25K transformations/month, 25GB storage
- Upload widget → easy user photo uploads

### Analytics: PostHog (Self-hosted or Cloud)

**Why PostHog:**
- Open source, generous free tier (1M events/month)
- Session recordings → watch how users navigate
- Feature flags → A/B test new features
- Funnels → track: opened app → searched → viewed venue → booked
- Retention → are users coming back weekly?

### Hosting: Vercel

**Why:**
- Next.js creator → best Next.js hosting, zero config
- Edge network → fast in India
- Free tier: 100GB bandwidth, serverless functions
- Pro ($20/month): custom domain, more bandwidth, analytics
- Preview deployments → every PR gets a preview URL

---

## 2. DATABASE SCHEMA (Supabase/PostgreSQL)

### Core Tables

```sql
-- Enable PostGIS for geospatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- ============================================
-- USERS
-- ============================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  bio TEXT,
  preferred_areas TEXT[],          -- ['triplicane', 'omr', 'anna-nagar']
  food_preferences TEXT[],         -- ['biryani', 'arabian', 'south-indian']
  lifestyle_settings JSONB DEFAULT '{}',
  -- lifestyle_settings contains opt-in features:
  -- { "prayer_times": true, "nearby_prayer_spaces": true, "ramadan_mode": true }
  review_count INT DEFAULT 0,
  is_trusted_reviewer BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- VENUES
-- ============================================
CREATE TABLE venues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES users(id),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,       -- URL-friendly: "al-taj-biryani-triplicane"
  description TEXT,
  category TEXT NOT NULL,          -- 'restaurant', 'cafe', 'dessert', 'street_food',
                                   -- 'experience', 'cultural_space', 'shisha_lounge',
                                   -- 'game_cafe', 'rooftop'
  cuisine_tags TEXT[],             -- ['biryani', 'arabian', 'mughlai']
  area TEXT NOT NULL,              -- 'triplicane', 'royapettah', 'omr', etc.
  address TEXT NOT NULL,
  location GEOGRAPHY(POINT, 4326), -- PostGIS point for geo queries
  phone TEXT,
  whatsapp TEXT,                   -- WhatsApp number for booking
  website TEXT,

  -- Operating hours (JSONB for flexibility)
  operating_hours JSONB NOT NULL,
  -- Example: {
  --   "mon": { "open": "11:00", "close": "23:00" },
  --   "tue": { "open": "11:00", "close": "23:00" },
  --   "fri": { "open": "11:00", "close": "01:00" },
  --   "sat": { "open": "11:00", "close": "01:00" }
  -- }

  price_range INT CHECK (price_range BETWEEN 1 AND 3), -- 1=budget, 2=mid, 3=premium

  -- Trust badges
  is_clean_kitchen_verified BOOLEAN DEFAULT FALSE,
  is_family_friendly BOOLEAN DEFAULT FALSE,
  is_women_safe BOOLEAN DEFAULT FALSE,
  is_late_night_verified BOOLEAN DEFAULT FALSE,
  is_community_favorite BOOLEAN DEFAULT FALSE,
  verified_at TIMESTAMPTZ,
  next_verification_due TIMESTAMPTZ,

  -- Aggregated stats (updated by trigger/cron)
  avg_rating DECIMAL(3,2) DEFAULT 0,
  review_count INT DEFAULT 0,
  bookmark_count INT DEFAULT 0,
  checkin_count INT DEFAULT 0,

  -- Media
  cover_photo_url TEXT,
  photos TEXT[],                   -- Array of photo URLs
  menu_pdf_url TEXT,

  -- Status
  status TEXT DEFAULT 'active',    -- 'active', 'pending', 'inactive'
  is_featured BOOLEAN DEFAULT FALSE,
  featured_until TIMESTAMPTZ,

  -- Subscription (B2B SaaS)
  subscription_tier TEXT DEFAULT 'free', -- 'free', 'starter', 'pro', 'enterprise'
  subscription_expires_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Spatial index for "near me" queries
CREATE INDEX idx_venues_location ON venues USING GIST(location);
CREATE INDEX idx_venues_category ON venues(category);
CREATE INDEX idx_venues_area ON venues(area);
CREATE INDEX idx_venues_status ON venues(status);

-- ============================================
-- REVIEWS
-- ============================================
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  text TEXT,
  photos TEXT[],

  -- Specific ratings
  food_rating INT CHECK (food_rating BETWEEN 1 AND 5),
  ambiance_rating INT CHECK (ambiance_rating BETWEEN 1 AND 5),
  service_rating INT CHECK (service_rating BETWEEN 1 AND 5),
  safety_rating INT CHECK (safety_rating BETWEEN 1 AND 5),  -- key differentiator

  -- Metadata
  visit_type TEXT,                 -- 'solo', 'couple', 'friends', 'family'
  visited_at TIMESTAMPTZ,         -- when they actually visited
  helpful_count INT DEFAULT 0,

  -- Owner response
  owner_response TEXT,
  owner_responded_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reviews_venue ON reviews(venue_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);

-- ============================================
-- EVENTS
-- ============================================
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  venue_id UUID REFERENCES venues(id),
  organizer_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  category TEXT NOT NULL,          -- 'comedy', 'music', 'food_walk', 'workshop',
                                   -- 'cultural', 'art', 'sports_screening', 'meetup'
  cover_photo_url TEXT,
  photos TEXT[],

  -- Timing
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,

  -- Location (may differ from venue if outdoor/multi-stop)
  location_name TEXT,
  location_address TEXT,
  location GEOGRAPHY(POINT, 4326),

  -- Pricing & Capacity
  is_free BOOLEAN DEFAULT FALSE,
  price DECIMAL(10,2),
  max_capacity INT,
  spots_remaining INT,

  -- Booking
  booking_url TEXT,                -- external booking link (MVP)
  booking_type TEXT DEFAULT 'external', -- 'external', 'in_app'

  -- Social
  interested_count INT DEFAULT 0,
  going_count INT DEFAULT 0,

  status TEXT DEFAULT 'upcoming',  -- 'upcoming', 'ongoing', 'completed', 'cancelled'

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_events_starts_at ON events(starts_at);
CREATE INDEX idx_events_venue ON events(venue_id);
CREATE INDEX idx_events_status ON events(status);

-- ============================================
-- BOOKINGS
-- ============================================
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  venue_id UUID REFERENCES venues(id),
  event_id UUID REFERENCES events(id),       -- NULL if table booking, set if event
  booking_type TEXT NOT NULL,                 -- 'table', 'event', 'package'

  -- Table booking specifics
  party_size INT,
  booking_date DATE,
  booking_time TIME,
  special_requests TEXT,

  -- Payment
  amount DECIMAL(10,2),
  commission_amount DECIMAL(10,2),            -- your cut
  payment_status TEXT DEFAULT 'pending',      -- 'pending', 'paid', 'refunded'
  razorpay_payment_id TEXT,
  razorpay_order_id TEXT,

  -- Status
  status TEXT DEFAULT 'pending',              -- 'pending', 'confirmed', 'completed',
                                              -- 'cancelled', 'no_show'
  confirmed_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  cancellation_reason TEXT,

  -- Communication
  whatsapp_confirmation_sent BOOLEAN DEFAULT FALSE,
  whatsapp_reminder_sent BOOLEAN DEFAULT FALSE,
  review_prompt_sent BOOLEAN DEFAULT FALSE,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_venue ON bookings(venue_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);

-- ============================================
-- CHECK-INS (for "Tonight's Vibe" feed)
-- ============================================
CREATE TABLE checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  venue_id UUID REFERENCES venues(id),
  vibe_tag TEXT,                   -- 'buzzing', 'chill', 'empty', 'crowded', 'romantic'
  note TEXT,                       -- "Amazing biryani tonight!"
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_checkins_venue ON checkins(venue_id);
CREATE INDEX idx_checkins_created ON checkins(created_at DESC);

-- ============================================
-- BOOKMARKS
-- ============================================
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  venue_id UUID REFERENCES venues(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, venue_id)
);

-- ============================================
-- EVENT RSVPs
-- ============================================
CREATE TABLE event_rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  event_id UUID REFERENCES events(id),
  status TEXT DEFAULT 'interested',  -- 'interested', 'going'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, event_id)
);

-- ============================================
-- VENUE TOP DISHES (community voted)
-- ============================================
CREATE TABLE venue_dishes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  venue_id UUID REFERENCES venues(id),
  name TEXT NOT NULL,
  photo_url TEXT,
  vote_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 3. API DESIGN (Key Endpoints)

### Venue APIs

```
GET    /api/venues
       ?lat=13.08&lng=80.27           -- user location
       &radius=5                       -- km
       &open_now=true                  -- THE killer filter
       &category=restaurant,cafe
       &cuisine=biryani,arabian
       &area=triplicane
       &price_range=1,2
       &badges=clean_kitchen,family_friendly
       &sort=distance|rating|popular
       &page=1&limit=20

GET    /api/venues/:slug              -- venue detail page
GET    /api/venues/:id/reviews        -- paginated reviews
POST   /api/venues/:id/reviews        -- submit review (auth required)
GET    /api/venues/:id/dishes         -- top dishes
POST   /api/venues/:id/checkin        -- check in (auth required)
POST   /api/venues/:id/bookmark       -- bookmark (auth required)
```

### Event APIs

```
GET    /api/events
       ?date=2026-06-14               -- specific date
       &category=comedy,food_walk
       &area=triplicane
       &is_free=true
       &sort=date|popular

GET    /api/events/:slug              -- event detail
POST   /api/events/:id/rsvp           -- interested/going (auth required)
```

### Booking APIs

```
POST   /api/bookings                  -- create booking
GET    /api/bookings/mine             -- user's bookings
PATCH  /api/bookings/:id/cancel       -- cancel booking
POST   /api/bookings/:id/confirm      -- venue confirms
```

### Feed API

```
GET    /api/feed
       ?lat=13.08&lng=80.27
       &page=1&limit=20
       -- Returns mixed feed: checkins, new venues, events, trending
```

### Search API

```
GET    /api/search?q=biryani+late+night+triplicane
       -- Full-text search across venues, events, reviews
       -- Uses PostgreSQL full-text search (tsvector)
```

### AI API

```
POST   /api/ai/plan-evening
       Body: { vibe: "chill", budget: "medium", area: "triplicane",
               group_size: 4, preferences: ["biryani", "dessert"] }
       -- Returns: suggested venues + activity + route
```

---

## 4. "OPEN NOW" — THE KILLER FEATURE (Deep Dive)

This is the single most important feature. Zomato/Google show "hours" but they're
often wrong. NytOut's "Open Now" must be RELIABLE.

### How It Works

```
-- PostgreSQL function to check if venue is open right now
CREATE OR REPLACE FUNCTION is_venue_open(
  venue_hours JSONB,
  check_time TIMESTAMPTZ DEFAULT NOW()
) RETURNS BOOLEAN AS $$
DECLARE
  day_name TEXT;
  day_hours JSONB;
  open_time TIME;
  close_time TIME;
  current_time_val TIME;
BEGIN
  -- Get current day name (lowercase)
  day_name := LOWER(to_char(check_time AT TIME ZONE 'Asia/Kolkata', 'Dy'));
  current_time_val := (check_time AT TIME ZONE 'Asia/Kolkata')::TIME;

  -- Get hours for today
  day_hours := venue_hours -> day_name;
  IF day_hours IS NULL THEN RETURN FALSE; END IF;

  open_time := (day_hours ->> 'open')::TIME;
  close_time := (day_hours ->> 'close')::TIME;

  -- Handle overnight (e.g., open 6 PM, close 2 AM)
  IF close_time < open_time THEN
    RETURN current_time_val >= open_time OR current_time_val <= close_time;
  ELSE
    RETURN current_time_val >= open_time AND current_time_val <= close_time;
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;
```

### Accuracy Measures
1. Team verifies hours during onboarding visit
2. User reports: "This place was closed when it said open" → flag for review
3. Venue owner can update hours in real-time via dashboard
4. Special hours: holidays, Ramadan timing changes → venue owner updates
5. "Closing Soon" badge: shows when venue closes within 1 hour

---

## 5. ARCHITECTURE DIAGRAM

```
                    +-------------------+
                    |     User (PWA)    |
                    |   Next.js 15 App  |
                    +--------+----------+
                             |
                    +--------v----------+
                    |      Vercel       |
                    |  (Edge Network)   |
                    +--------+----------+
                             |
              +--------------+--------------+
              |              |              |
     +--------v---+  +------v------+  +----v--------+
     |  Supabase  |  |   Claude    |  |  Razorpay   |
     |            |  |    API      |  |  Payments   |
     | - Auth     |  | - Planner   |  | - UPI       |
     | - Postgres |  | - Search    |  | - Route     |
     | - PostGIS  |  | - Summaries |  | - Subs      |
     | - Storage  |  +-------------+  +-------------+
     | - Realtime |
     | - Edge Fn  |        +-------------+
     +------------+        |  Gupshup    |
                           |  WhatsApp   |
     +-------------+       | - Confirm   |
     | Cloudinary  |       | - Remind    |
     | - Photos    |       | - Market    |
     | - Optimize  |       +-------------+
     +-------------+
                    +-------------+
                    |  PostHog    |
                    | - Analytics |
                    | - Funnels   |
                    +-------------+

                    +----------------+
                    | Google Maps    |
                    | - Map tiles    |
                    | - Places API   |
                    | - Directions   |
                    +----------------+
```

---

## 6. PROJECT STRUCTURE

```
nytout/
  src/
    app/                          -- Next.js App Router
      (auth)/
        login/page.tsx            -- Google + Phone OTP login
        onboarding/page.tsx       -- preferences setup
      (main)/
        layout.tsx                -- bottom tab navigation
        page.tsx                  -- Tonight's Vibe feed (home)
        explore/
          page.tsx                -- Map + list venue discovery
        events/
          page.tsx                -- Events listing
          [slug]/page.tsx         -- Event detail
        venue/
          [slug]/page.tsx         -- Venue detail
          [slug]/reviews/page.tsx -- All reviews
        search/page.tsx           -- Search
        bookings/page.tsx         -- My bookings
        profile/
          page.tsx                -- User profile
          settings/page.tsx       -- Settings (lifestyle toggles here)
          bookmarks/page.tsx      -- Saved venues
      dashboard/                  -- Venue owner dashboard (B2B)
        layout.tsx
        page.tsx                  -- Overview
        bookings/page.tsx         -- Manage bookings
        reviews/page.tsx          -- View & respond to reviews
        analytics/page.tsx        -- Insights
        settings/page.tsx         -- Update venue info
      api/
        venues/route.ts
        events/route.ts
        bookings/route.ts
        feed/route.ts
        search/route.ts
        ai/plan-evening/route.ts
        webhooks/
          razorpay/route.ts       -- Payment webhooks
    components/
      ui/                         -- shadcn/ui components
      venue/
        VenueCard.tsx
        VenueMap.tsx
        VenueDetail.tsx
        OpenNowBadge.tsx
        TrustBadges.tsx
      events/
        EventCard.tsx
        EventDetail.tsx
      feed/
        FeedItem.tsx
        CheckinCard.tsx
        TrendingSection.tsx
      booking/
        BookingForm.tsx
        BookingConfirmation.tsx
      reviews/
        ReviewCard.tsx
        ReviewForm.tsx
        RatingStar.tsx
      search/
        SearchBar.tsx
        SearchResults.tsx
      layout/
        BottomNav.tsx
        Header.tsx
    lib/
      supabase/
        client.ts                 -- Supabase browser client
        server.ts                 -- Supabase server client
        middleware.ts             -- Auth middleware
      razorpay.ts                 -- Payment utilities
      whatsapp.ts                 -- Gupshup/WhatsApp helpers
      maps.ts                     -- Google Maps utilities
      ai.ts                       -- Claude API wrapper
      geo.ts                      -- Geolocation helpers
      time.ts                     -- "Open Now" calculation, prayer times
      constants.ts                -- Areas, cuisines, categories
    hooks/
      useLocation.ts              -- Get user's current location
      useOpenNow.ts               -- Filter venues by open status
      useVenueSearch.ts           -- Search with debounce
    types/
      venue.ts
      event.ts
      booking.ts
      review.ts
      user.ts
  public/
    manifest.json                 -- PWA manifest
    sw.js                         -- Service worker
    icons/                        -- App icons (various sizes)
  supabase/
    migrations/                   -- Database migrations
    seed.sql                      -- Initial seed data (test venues)
```

---

See PART 3 for Build Phases, MVP Sprint Plan, and Monetization Implementation.
