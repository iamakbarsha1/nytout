# NytOut — Project Blueprint PART 5
# Feature Engineering, Pain Point Resolution, Build Methodology

---

## 1. PAIN POINT → FEATURE → SOLUTION MAP

Every feature exists to kill a specific pain. No feature without a pain.

### Pain 1: "Where to eat after 10 PM?"

```
WHO: Everyone in Chennai (and every city after)
FREQUENCY: 3-5x/week for young professionals, 1-2x/week for families
CURRENT FIX: Google Maps → shows "Open" but restaurant closed. Zomato → hours outdated.
WHY IT FAILS: No one updates hours. No penalty for wrong info. No real-time signal.

NYTOUT SOLUTION:
  Feature: "Open Now" — THE killer feature
  How it works:
    1. PostGIS query filters venues by location (within radius)
    2. is_venue_open() function checks current time against venue's operating_hours
    3. Overnight handling: venue open 6PM-2AM works correctly
    4. "Closing Soon" warning when < 60 min left
    5. Accuracy maintained by:
       - Team verification during onboarding (physically walk in, confirm hours)
       - User reports: "This place was actually closed" → flag for review
       - Owner dashboard: update hours in real-time (Ramadan, holidays)
       - Crowdsourced: check-in data confirms venue is active

  Technical Deep Dive:
    - Query: WHERE is_venue_open(operating_hours, timezone) = TRUE
    - Combined with PostGIS: AND ST_DWithin(location, user_point, radius_meters)
    - Index: GIST on location + btree on status
    - Response time target: < 200ms for 500 venues within 10km
    - Cache: Redis/Supabase cache for frequently queried areas (5 min TTL)

  UX Decision:
    - "Open Now" toggle is ALWAYS visible at top of explore page
    - Not buried in filters. It's the primary CTA.
    - Default: OFF (show all venues). But prominent enough that users tap immediately.
    - Color: green pulsing dot = open, red = closed, orange = closing soon
```

### Pain 2: "What's happening tonight?"

```
WHO: Young professionals (22-35), college students (18-22)
FREQUENCY: Every weekend, some weekdays
CURRENT FIX: Scroll 5+ Instagram accounts, check 3 WhatsApp groups, still miss things
WHY IT FAILS: Information scattered across platforms. No single aggregator. FOMO is real.

NYTOUT SOLUTION:
  Feature: "Tonight's Vibe" — real-time social feed
  How it works:
    1. Aggregated feed combining:
       - User check-ins at venues ("Ahmed checked in at Buhari's — 'buzzing tonight!'")
       - New events posted today
       - Trending venues (most check-ins in last 4 hours)
       - Staff picks ("Our pick for tonight: XYZ in Anna Nagar")
       - Weather-aware recs (rainy → indoor spots, cool night → rooftop/beach)
    2. Location-aware: nearby activity ranks higher
    3. Real-time updates via Supabase Realtime subscriptions
    4. Pull-to-refresh for manual refresh

  Technical Deep Dive:
    - Feed is server-computed, not client-side
    - Edge function runs every 5 min:
      - Count check-ins per venue in last 4 hours → trending
      - Check weather API (OpenWeatherMap) → tag indoor/outdoor
      - Sort by: recency * proximity * engagement
    - Feed items polymorphic: { type: 'checkin' | 'event' | 'trending' | 'pick' | 'new_venue' }
    - Pagination: cursor-based (created_at + id), not offset
    - Supabase Realtime: subscribe to checkins table → push new items to feed

  UX Decision:
    - Home screen IS the feed. Not a map. Not a search.
    - User opens app → immediately sees "what's happening NOW"
    - This is the Instagram model: open → scroll → discover
    - Search and map are one tap away in bottom nav
```

### Pain 3: "Is this place safe for families/women?"

```
WHO: Families with kids, women friend groups, couples
FREQUENCY: Every outing (this is a BLOCKER — they won't go without confidence)
CURRENT FIX: Ask friends, read generic Zomato reviews, gamble
WHY IT FAILS: Generic reviews don't cover safety/vibe. No structured trust signals.

NYTOUT SOLUTION:
  Feature: Trust Badge System — structured verification
  How it works:
    1. "Family Friendly" badge:
       - Criteria: kids welcome, no smoking area, appropriate music/decor
       - Verification: community votes (>70% mark as family-friendly) + team visit
       - Display: badge on venue card + detail page
    2. "Women Safe" badge:
       - Criteria: well-lit, safe neighborhood, good staff behavior, clean restrooms
       - Verification: women reviewers rate safety 4+/5 across 10+ reviews
       - Automatic: algorithm checks safety_rating avg from women-identifying users
    3. "Clean Kitchen Verified" badge:
       - Criteria: kitchen hygiene, ingredient sourcing, food handling
       - Verification: NytOut team physical inspection with photo documentation
       - Implicit halal check embedded in process
       - Re-verified every 6 months
       - THIS is the moat. No competitor does physical inspections.
    4. "Late Night Verified" badge:
       - Criteria: actually open past 10 PM (not lying)
       - Verification: team + user check-in data confirms
    5. "Community Favorite" badge:
       - Criteria: 4.5+ rating, 50+ reviews
       - Automatic: algorithm awards when threshold hit

  Review System Enhancement:
    - Sub-ratings: Food (1-5), Ambiance (1-5), Service (1-5), Safety (1-5)
    - Safety rating is UNIQUE to NytOut — no other platform asks this
    - Visit type context: Solo / Couple / Friends / Family
       → "4.5 stars from 30 family visits" = powerful trust signal
    - Photo reviews: user uploads food photos → social proof

  UX Decision:
    - Badges visible on EVERY venue card (explore list + map popup)
    - Badge row: icon + label, max 3 shown, rest in detail page
    - Tap badge → explanation: "What does Clean Kitchen Verified mean?"
    - Filter by badge: "Show only Family Friendly venues"
```

### Pain 4: "I don't drink but want to go out"

```
WHO: Muslims (200M+ in India), sober-curious, health-conscious, under-21, pregnant women
FREQUENCY: Constant unmet need. This audience has NO platform.
CURRENT FIX: Stay home OR go to bars awkwardly OR rotate same 5 spots
WHY IT FAILS: Every "nightlife" platform is alcohol-first. Zomato has bar filter but default view includes them.

NYTOUT SOLUTION:
  Feature: Platform Architecture — alcohol simply doesn't exist here
  How it works:
    1. Bars and pubs are NEVER listed. Not filtered out. Never onboarded.
    2. Venue categories: restaurant, cafe, dessert, street_food, experience,
       cultural_space, shisha_lounge, game_cafe, rooftop (food-focused)
    3. No "no alcohol" filter needed — absence is the default
    4. Content curation: food, culture, experiences, comedy, music, art
    5. Settings toggle for lifestyle features:
       - Prayer times widget
       - Nearby prayer spaces on map
       - Ramadan mode (suhoor/iftar spots + timing-aware)
       - OFF by default. Visible only if user enables.

  The Genius of This Approach:
    - Muslim users: "Finally, an app made for me" (toggle on lifestyle features)
    - Non-Muslim users: "Cool late-night food app" (never notice what's missing)
    - Women groups: "Safe night out" (trust badges)
    - College kids: "Fun stuff without bars" (events + experiences)
    - Parents: "Family dinner discovery" (family-friendly filter)
    - Same product. Five different value propositions. Zero controversy.

  UX Decision:
    - NEVER mention "halal", "no alcohol", or any exclusionary language
    - Marketing: "Find your vibe tonight — food, culture, experiences"
    - If asked "why no bars?": "We focus on food, culture, and experiences"
    - Lifestyle features buried in Settings > Preferences > Lifestyle
    - Ramadan mode activated in settings, surfaces iftar/suhoor timing prominently
```

### Pain 5: "How do I get more customers?" (Venue Owner)

```
WHO: Small restaurant owners (Ahmed Uncle persona). Can't afford Zomato ads.
FREQUENCY: Permanent pain. Revenue = survival.
CURRENT FIX: Zomato ads (₹15K+/month, bad ROI), Instagram (no skills), word of mouth
WHY IT FAILS: Zomato is pay-to-play. Small venues invisible. No analytics. No CRM.

NYTOUT SOLUTION:
  Feature: Venue Dashboard (B2B SaaS) — bring customers + show proof
  How it works:
    Free tier (every venue):
      - Listed on platform with photo, menu, hours
      - Receive bookings
      - View reviews
      - This alone is more than most venues have

    Starter tier (₹999/month):
      - Booking management: accept/reject/track
      - Respond to reviews publicly
      - Basic analytics: bookings/week, rating trend, popular dishes
      - WhatsApp booking confirmations auto-sent

    Pro tier (₹2,999/month):
      - Advanced analytics: peak hours heatmap, customer demographics,
        repeat visitor rate, avg party size, revenue attribution
      - WhatsApp marketing: send specials/offers to opted-in past visitors
      - Featured listing: appear as "Tonight's Top Pick" (1 week/month)
      - Priority support: direct WhatsApp to NytOut team

  Onboarding Flow (Critical for Adoption):
    1. NytOut team walks into restaurant
    2. "We have 2,000 people looking for places like yours. Free listing."
    3. Team takes photos, collects menu, verifies hours
    4. Creates profile — owner gets login via WhatsApp
    5. Owner sees first bookings → "Want the dashboard? ₹999/month"
    6. Value is PROVEN before asking for money. Not the other way around.

  UX Decision (Venue Dashboard):
    - Mobile-first (these owners check from their phone, not laptop)
    - Simple: big numbers, green/red arrows (up/down vs last week)
    - One-tap: confirm booking, reply to review
    - WhatsApp integration: all notifications via WhatsApp (owners live here)
    - Language: dashboard in owner's local language (Tamil, Hindi, Malay, Arabic)
```

### Pain 6: "I want something new, not just dinner"

```
WHO: Experience seekers, couples, friend groups tired of same routine
CURRENT FIX: BookMyShow (events only, no food context), Google (generic)

NYTOUT SOLUTION:
  Feature: Curated Experience Packages + AI Evening Planner
  How it works:
    Packages (human-curated):
      - "Triplicane Night Out" — biryani → dessert → beach walk (₹999)
      - "Date Night Royapettah" — rooftop cafe → heritage walk (₹799)
      - "Bro Night OMR" — shawarma → cricket screening → chai (₹599)
      - One-click books everything. You keep 20% margin.

    AI Planner (Claude API):
      - User says: "Plan my Friday night. 4 friends, ₹2000 budget, chill vibe, Triplicane area"
      - Claude queries venue database, considers:
        - Open venues at requested time
        - Matching vibe (chill → quiet cafes, not buzzing spots)
        - Budget allocation across stops
        - Walking distance between venues
        - Weather (rain → skip outdoor stops)
      - Returns: 2-3 plan options with timings, distances, expected cost
      - User picks one → one-click book all venues

  UX Decision:
    - "Plan My Night" button on home screen (post-MVP)
    - Conversational UI: chat-like interface for AI planner
    - Package cards: itinerary-style (timeline view, venue photos at each stop)
    - "I'm Feeling Lucky" button: random plan based on location + time
```

### Pain 7: "Group plans always fall apart"

```
WHO: Friend groups (4-10 people). Every group chat about "where should we go?"
CURRENT FIX: 45 messages in WhatsApp group, someone says "let's decide later", nothing happens

NYTOUT SOLUTION:
  Feature: Group Planning ("Plan a Night") — post-MVP
  How it works:
    1. Creator starts plan: picks date, budget range, area
    2. Shares link via WhatsApp / NytOut
    3. Each friend browses suggested venues (filtered by criteria)
    4. Everyone votes: heart or skip
    5. Majority wins → auto-book with split payment
    6. Group checklist: "who's driving?", "dietary restrictions?"
    7. Day-of: everyone gets WhatsApp with venue name, time, directions

  Split Bill Calculator:
    - After dining: enter total, number of people
    - UPI collect request sent to each friend
    - No more "bro, send me the money" follow-ups

  UX Decision:
    - WhatsApp-first sharing (not in-app invites — friction too high)
    - Voting UI: Tinder-style swipe (fun, gamified)
    - 24-hour voting window → auto-pick winner
    - If tie → creator breaks tie
```

---

## 2. BUILD METHODOLOGY — HOW WE PROCEED

### Development Philosophy

```
1. OFFLINE FIRST, CODE SECOND
   Validate with content (Instagram, WhatsApp, food walks) before writing code.
   Every feature must have evidence of demand before building.

2. SHIP WEEKLY, NOT MONTHLY
   Every Friday = deploy. Small increments. User feedback drives next week.
   Week 1: venue cards. Week 2: map. Week 3: filters. Week 4: reviews.
   NOT: "build everything for 2 months then launch."

3. MOBILE-FIRST, DESKTOP-TOLERATE
   95% of users open NytOut at 9 PM from their phone. Design for 375px first.
   Desktop = admin dashboard only. User-facing = mobile.

4. DATA BEFORE FEATURES
   Platform is only as good as venue data. Prioritize:
   - Accurate hours (verified by team visit)
   - Real photos (not stock, not Google Street View)
   - Honest reviews (from real visitors)
   Bad data = broken trust = dead platform.

5. COMMUNITY BEFORE CODE
   500 WhatsApp members who trust your recommendations > 50,000 app installs from ads.
   Community = distribution channel + content creators + trust validators.
```

### Build Order Rationale

```
WHY THIS ORDER:

Phase 0 (Foundation) first because:
  → Can't show venues without database
  → Can't let users in without auth
  → Can't iterate without deployment pipeline

Phase 1 (Venue Discovery) second because:
  → This IS the product. "Find food near me, open now."
  → If this doesn't work, nothing else matters.
  → "Open Now" accuracy is the make-or-break feature.

Phase 2 (Reviews + Social) third because:
  → Discovery without reviews = no trust signal = no action
  → Check-ins create content = feeds "Tonight's Vibe"
  → Social proof drives bookings

Phase 3 (Events) fourth because:
  → Expands beyond food = broader audience
  → Positions as "experience platform" not just "food app"
  → Events have built-in urgency (this Saturday!) = engagement driver

Phase 4 (Booking + Payments) last because:
  → Revenue features built on top of engagement
  → By now you have: venues + reviews + events + users = foundation for charging
  → Never ask for money before proving value

DO NOT BUILD:
  → AI planner before 100+ venues (needs data to recommend)
  → Group planning before 1,000+ users (needs network)
  → Experience packages before 50+ venues (needs variety)
  → Venue dashboard before 20+ bookings (needs data to show)
```

### Technical Build Standards

```
CODE QUALITY:
  - TypeScript strict mode. No `any`.
  - Zod schemas for all API inputs/outputs
  - Server Components by default, Client Components only when needed
  - Error boundaries on every route
  - Loading states (skeleton UI) for every async fetch
  - Optimistic updates for user actions (bookmark, RSVP, check-in)

PERFORMANCE:
  - First Contentful Paint: < 1.5s on 4G
  - Time to Interactive: < 3s
  - Venue list load: < 200ms (paginated, 20 items)
  - Image lazy loading with blur placeholder
  - Service worker caching: venue data, static assets, map tiles
  - Bundle size budget: < 150KB initial JS

TESTING:
  - Unit tests: utility functions (is_venue_open, formatPrice, currency conversion)
  - Integration tests: API routes (venue search, booking flow, payment webhook)
  - E2E tests (Playwright): critical flows
    - Search → View venue → Book table
    - Browse events → RSVP → Get reminder
    - Leave review with photos
  - Visual regression: key pages (Chromatic or Percy)

CI/CD:
  - GitHub Actions:
    - On PR: lint + type-check + unit tests + build
    - On merge to main: deploy to Vercel preview
    - On tag: deploy to production
  - Branch strategy:
    - main = production
    - dev = staging
    - feature/* = feature branches

MONITORING:
  - PostHog: user analytics, funnels, retention
  - Sentry: error tracking (catch runtime errors in production)
  - Vercel Analytics: web vitals (LCP, FID, CLS)
  - Uptime: BetterUptime or UptimeRobot (free tier)
  - Supabase Dashboard: DB performance, auth metrics
```

---

## 3. FEATURE PRIORITY MATRIX

Scoring: Impact (1-5) x Effort (inverse, 5=easy, 1=hard)

| Feature | Impact | Effort | Score | Phase |
|---------|--------|--------|-------|-------|
| Open Now filter | 5 | 4 | 20 | MVP |
| Venue list + map | 5 | 3 | 15 | MVP |
| Venue detail page | 5 | 3 | 15 | MVP |
| Search | 4 | 4 | 16 | MVP |
| User reviews | 5 | 3 | 15 | MVP |
| Photo uploads | 4 | 4 | 16 | MVP |
| Tonight's Vibe feed | 4 | 3 | 12 | MVP |
| Check-ins | 3 | 4 | 12 | MVP |
| Event listings | 4 | 3 | 12 | Phase 3 |
| Table booking (WhatsApp redirect) | 5 | 5 | 25 | MVP |
| Table booking (in-app + payment) | 5 | 2 | 10 | Phase 4 |
| Event ticketing | 4 | 2 | 8 | Phase 4 |
| Venue dashboard | 4 | 2 | 8 | Phase 4 |
| AI evening planner | 3 | 2 | 6 | Post-MVP |
| Group planning | 3 | 1 | 3 | Post-MVP |
| Experience packages | 4 | 2 | 8 | Post-MVP |
| Prayer times/lifestyle | 3 | 4 | 12 | Phase 3 |
| Multi-city support | 5 | 2 | 10 | Phase 5 |
| Multi-currency payments | 5 | 1 | 5 | Phase 5 |
| i18n/localization | 4 | 2 | 8 | Phase 5 |
| Native app (React Native) | 3 | 1 | 3 | Phase 6 |

---

## 4. USABILITY DESIGN PRINCIPLES

### Core UX Rules for NytOut

```
1. ONE-THUMB REACHABLE
   Everything important within thumb reach on mobile.
   Bottom nav. Bottom sheets (not modals). Pull-up actions.

2. 3-TAP RULE
   Open app → find venue → take action (book/call/navigate) in 3 taps max.
   If it takes more, the UX is broken.

3. SHOW, DON'T TELL
   Photos > descriptions. Stars > paragraphs. Badges > explanations.
   User decides in 2 seconds. Make those 2 seconds count.

4. OFFLINE-AWARE
   Service worker caches venue data. If no connection:
   - Show cached venues with "Last updated X ago" notice
   - Reviews/check-ins queued, submitted when online
   - Map tiles cached for visited areas

5. PROGRESSIVE DISCLOSURE
   - First visit: see venues, open/closed, basic info
   - After sign-in: reviews, bookmarks, check-ins unlock
   - After 3+ visits: AI planner, group features, packages
   Don't overwhelm new users with features they don't need yet.

6. CONTEXTUAL EVERYTHING
   - 9 PM on Friday → home screen: "Tonight's Vibe" + trending + nearby open spots
   - 2 PM on Tuesday → home screen: "This weekend" events + new venue additions
   - Ramadan (if enabled) → surface iftar spots, suhoor timing
   - Rainy day → indoor spots highlighted

7. SHARE-FIRST DESIGN
   Every screen can be shared:
   - Venue card → generates WhatsApp-ready card (image + link)
   - Event → shareable ticket/RSVP link
   - Plan → shareable itinerary
   - Review → shareable review card for Instagram stories
```

### Accessibility Standards

```
MANDATORY:
  - WCAG 2.1 AA compliance
  - Color contrast: 4.5:1 minimum for text
  - Touch targets: 44x44px minimum
  - Screen reader support: all images have alt text, all buttons labeled
  - Focus indicators visible on all interactive elements
  - Reduced motion: respect prefers-reduced-motion

RECOMMENDED:
  - Large text option in settings
  - High contrast mode
  - Voice search (post-MVP)
  - Haptic feedback on actions (check-in, bookmark)
```

---

## 5. COMPETITIVE ANALYSIS — DEEP BREAKDOWN

### Why NytOut Wins Against Each Competitor

```
VS ZOMATO:
  Zomato weakness: Late-night data unreliable. Bar-heavy nightlife.
                   Restaurant discovery commoditized. No experiences.
  NytOut strength: "Open Now" accuracy. No bars. Trust badges. Experiences.
  How to co-exist: Users use Zomato for delivery + NytOut for going out.
  Risk: Zomato adds "Open Now" feature → still lacks trust badges + community.

VS SWIGGY DINEOUT:
  Dineout weakness: Same venues as Zomato. Table booking only. No events. No social.
  NytOut strength: Curated, not comprehensive. Community reviews. Events + experiences.
  How to co-exist: Dineout = utility (book any table), NytOut = discovery (find new spots).

VS BOOKMYSHOW:
  BMS weakness: Events only. No food. No discovery. Transactional.
  NytOut strength: Food + events + experiences in one flow. Social layer.
  How to co-exist: BMS for concerts/movies, NytOut for comedy/food walks/cultural.

VS PARTY HUNT:
  Party Hunt weakness: Alcohol-first. Excludes 40%+ of population.
  NytOut strength: Inclusive. Broader audience. Same discovery UX without alcohol.
  Direct competitor: most overlap. Win by: better data, trust badges, community.

VS INSTAGRAM (the real competitor):
  Instagram weakness: Discovery is random. No booking. No structure. Ephemeral.
  NytOut strength: Structured data. "Open Now". Reviews. Booking. Persistent.
  Strategy: USE Instagram as acquisition channel, not compete with it.
  Instagram drives awareness → NytOut converts to action (booking/visit/review).
```

### The Moats Over Time

```
Month 1-3: CONTENT moat (Instagram posts, food walk photos, venue data)
Month 3-6: COMMUNITY moat (reviews, check-ins, WhatsApp members)
Month 6-12: RELATIONSHIP moat (venue owners depend on you for customers)
Month 12-24: DATA moat (you know what's popular when, where, who visits)
Month 24+: NETWORK moat (users → reviews → venues → users cycle)

Each moat makes it harder for competitors to replicate.
By month 24, switching cost is high:
  - Users: their reviews, bookmarks, history live here
  - Venues: their bookings, analytics, customer base here
  - Community: relationships, trust, habits formed
```

---

## 6. IMMEDIATE EXECUTION PLAN

### What to Do Right Now (This Week)

```
DAY 1 (Today):
  [x] Read entire blueprint (PART 1-5)
  [ ] Create @nytout.chennai Instagram account
  [ ] Design logo (Canva — simple, modern, neon-inspired)
  [ ] First post: "5 places open past midnight in Chennai you didn't know"

DAY 2:
  [ ] Create NytOut WhatsApp Community
  [ ] Invite 20 friends who love eating out
  [ ] Post first "Tonight's Vibe" message (3 recs manually)

DAY 3:
  [ ] Walk Triplicane after 9 PM. Visit 5 restaurants.
  [ ] Take photos of: food, kitchen (ask permission), storefront, menu
  [ ] Ask owner: "Would you pay ₹999/month if I bring you 50 customers?"
  [ ] Document everything in a spreadsheet: name, address, hours, phone, notes

DAY 4:
  [ ] Walk Royapettah. Same process. 5 more venues.
  [ ] Instagram reel: "Hidden gems in Royapettah after midnight"

DAY 5:
  [ ] Plan first food walk route (4-5 stops, 2-3 hours, Triplicane)
  [ ] Create booking form (Google Form — date, name, phone)
  [ ] Price: ₹299/person, max 25 spots
  [ ] Post on Instagram + WhatsApp

DAY 6-7:
  [ ] Host food walk!
  [ ] Document with photos + video
  [ ] Collect feedback from attendees
  [ ] Post-walk content: reel, photos, reviews

WEEK 2: Start coding if Week 1 numbers look good:
  - 200+ Instagram followers
  - 50+ WhatsApp community members
  - 10+ venue conversations completed
  - Food walk waitlisted (more demand than slots)

If those numbers hit → npx create-next-app@latest nytout
If not → iterate on content for 1 more week
```

---

## Summary: The NytOut Operating System

```
PROBLEM: "What should we do tonight?" — broken for people who don't revolve around alcohol
SOLUTION: Curated late-night food + culture + experience discovery with trust signals
CORE INSIGHT: Build implicitly halal, brand inclusively. Same product, five audiences.

KILL CHAIN (how user goes from problem to solution):
  Pain → Discovery (Open Now, map, search)
       → Trust (badges, reviews, safety ratings)
       → Action (book, navigate, share)
       → Community (review, check-in, refer)
       → Revenue (commission, subscription, tickets)

GLOBAL PLAYBOOK:
  Chennai → prove model → document playbook → repeat in new cities
  Each city: 6-week launch process (research → content → onboard → beta → launch)
  Payments: Razorpay (India) → Stripe (global) → local providers (Indonesia, Nigeria)
  i18n: English → Hindi/Tamil → Malay/Indonesian → Arabic → European

BUILD ORDER:
  Content-first (Instagram + WhatsApp) → validate demand
  → MVP (venue discovery + Open Now) → prove core feature
  → Reviews + social → build community moat
  → Events → expand beyond food
  → Payments → monetize
  → Multi-city → scale
  → Global → dominate

THE FORMULA:
  Curate the supply (venue quality over quantity)
  → Build the trust (badges, inspections, reviews)
  → Own the moment (tonight, right now, near me)
  → Take a cut of every transaction
  → Expand to every city where people ask "what should we do tonight?"
```

---

Previous parts:
- PART 1: Problem, Users, Features (PROJECT-PART1.md)
- PART 2: Technical Architecture, Database, APIs (PROJECT-PART2.md)
- PART 3: Build Phases, Sprint Plan, Monetization (PROJECT-PART3.md)
- PART 4: Global Expansion, Payments, Localization (PROJECT-PART4.md)
