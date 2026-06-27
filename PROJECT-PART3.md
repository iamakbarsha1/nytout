# NytOut — Project Blueprint PART 3
# Build Phases, MVP Sprint Plan, Monetization, Launch

---

## 1. BUILD PHASES — DETAILED SPRINT PLAN

### PHASE 0: Foundation (Days 1-3)
**Goal:** Project scaffolding, database, auth — the skeleton.

```
Day 1:
  [x] npx create-next-app@latest nytout --ts --tailwind --app --src-dir
  [x] Install dependencies:
      - @supabase/supabase-js, @supabase/ssr
      - shadcn/ui init + core components (button, card, dialog, sheet, tabs, input)
      - @tanstack/react-query
      - framer-motion
      - react-hook-form + zod
      - nuqs (URL state for filters)
      - next-pwa
  [x] Supabase project setup:
      - Create project at supabase.com
      - Enable PostGIS extension
      - Run migration: users, venues, reviews, events, bookings, checkins tables
      - Configure Auth: Google provider + Phone OTP
      - Set up Row Level Security policies
  [x] Environment config (.env.local):
      - NEXT_PUBLIC_SUPABASE_URL
      - NEXT_PUBLIC_SUPABASE_ANON_KEY
      - SUPABASE_SERVICE_ROLE_KEY
      - NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
      - RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET (later)

Day 2:
  [x] Auth flow:
      - Login page: Google sign-in button + Phone OTP input
      - Auth middleware (protect routes)
      - User profile auto-creation on first login
      - Onboarding screen: pick preferred areas + food preferences
  [x] Layout:
      - Bottom navigation: Home | Explore | Events | Bookings | Profile
      - Header with search icon + location selector
      - Mobile-first responsive (375px base)

Day 3:
  [x] Seed data:
      - Manually add 10-15 real Chennai venues to database
      - Include: Triplicane biryani spots, Royapettah cafes, Anna Nagar dessert places
      - Add real photos (taken during validation walks)
      - Add real operating hours
  [x] PWA setup:
      - manifest.json (app name, icons, theme color)
      - Service worker (cache static assets)
      - "Add to Home Screen" prompt
```

### PHASE 1: Venue Discovery — The Core (Days 4-10)
**Goal:** User can find and explore venues. This IS the MVP.

```
Day 4-5: Explore Page (Map + List)
  - Map view (Google Maps):
    - Show venue markers on map
    - Tap marker → venue card popup
    - User's location dot
    - "Center on me" button
  - List view (default):
    - VenueCard component: photo, name, rating, cuisine tags, distance, open/closed badge
    - Infinite scroll pagination
    - Toggle between map/list views

Day 5-6: Filters
  - "Open Now" toggle (prominent, always visible) ← MOST IMPORTANT
  - Cuisine filter chips: Biryani, Arabian, Mughlai, South Indian, Cafe, Desserts, Street Food
  - Area filter: dropdown with Chennai neighborhoods
  - Price range: ₹ / ₹₹ / ₹₹₹ toggle
  - Vibe: Chill, Buzzing, Family, Date Night, Late Night
  - Badge filters: Family Friendly, Women Safe, Clean Kitchen
  - Filters stored in URL params (nuqs) → shareable filtered views

Day 7-8: Venue Detail Page
  - Photo carousel (embla-carousel)
  - Venue info: name, description, cuisine, area, hours, price range
  - Trust badges row
  - "Open Now" / "Closed" / "Closing in 45 min" dynamic badge
  - Operating hours table (highlight today)
  - Top dishes section (with photos)
  - Menu (PDF viewer or structured list)
  - Action buttons:
    - "Book a Table" → WhatsApp deeplink (MVP)
    - "Directions" → Google Maps deeplink
    - "Share" → native share sheet
    - "Bookmark" → save to profile
  - Reviews section (latest 5, "See all" link)
  - "Similar Venues" section

Day 9-10: Search
  - Search bar with autocomplete
  - Full-text search across venue names, cuisines, areas, dishes
  - PostgreSQL tsvector/tsquery for fast search
  - Recent searches (localStorage)
  - Popular searches: "biryani", "late night", "dessert near me"
```

### PHASE 2: Reviews & Social (Days 11-16)
**Goal:** Community content. Users contribute reviews, check-ins.

```
Day 11-12: Review System
  - Review form:
    - Overall rating (1-5 stars)
    - Sub-ratings: Food, Ambiance, Service, Safety
    - Text review
    - Photo upload (Cloudinary)
    - Visit type: Solo / Couple / Friends / Family
  - Review display:
    - ReviewCard: user avatar, name, rating, text, photos, date
    - "Helpful" button (upvote)
    - Owner response (if any)
  - All reviews page: sortable by recent, highest, lowest, most helpful

Day 13-14: Check-ins & Feed
  - Check-in button on venue page
  - Quick check-in: select vibe tag + optional note + optional photo
  - "Tonight's Vibe" home feed:
    - Recent check-ins from nearby venues
    - "Trending tonight" section (venues with most check-ins in last 4 hours)
    - New venue additions
    - Upcoming events
  - Pull-to-refresh
  - Realtime updates (Supabase Realtime subscription)

Day 15-16: User Profile
  - Profile page: name, avatar, review count, check-in count
  - My Reviews tab
  - My Bookmarks tab
  - Settings:
    - Edit profile
    - Preferred areas
    - Food preferences
    - Lifestyle toggles (prayer times, nearby prayer spaces)
    - Notification preferences
```

### PHASE 3: Events (Days 17-21)
**Goal:** Events listing + RSVP. Position NytOut as more than food.

```
Day 17-18: Events Listing
  - Events page:
    - Filter: This Week / This Weekend / This Month
    - Category chips: Comedy, Music, Food Walk, Workshop, Cultural, Sports Screening
    - EventCard: cover photo, title, date/time, venue, price, spots remaining
  - Event Detail Page:
    - Full description, photos
    - Date, time, venue (with map link)
    - Price + "Book" button (external link in MVP)
    - "Interested" / "Going" buttons
    - See who's going (friend count)
    - Share button

Day 19: Event Creation (Admin only, initially)
  - Admin panel to add events
  - Later: venue owners can create events from dashboard
  - Later: community members can submit events for approval

Day 20-21: Calendar & Reminders
  - "Add to Calendar" button (Google Calendar / Apple Calendar)
  - WhatsApp reminder 24 hours before (Gupshup API)
  - Post-event: "How was it?" review prompt
```

### PHASE 4: Booking & Payments (Days 22-28)
**Goal:** Start making money. Table booking + event tickets.

```
Day 22-23: Table Booking (V1)
  - Booking form: date, time, party size, special requests
  - Razorpay integration:
    - Deposit payment (₹200 per booking)
    - Razorpay Route: auto-split (85% to venue, 15% to you)
  - Booking confirmation:
    - In-app confirmation screen
    - WhatsApp confirmation message (Gupshup)
  - My Bookings page:
    - Upcoming / Past tabs
    - Cancel option (with policy)

Day 24-25: WhatsApp Notifications
  - Gupshup API integration
  - Template messages (must be pre-approved by Meta):
    1. Booking confirmation
    2. Booking reminder (2 hours before)
    3. Post-visit review prompt (next day)
  - Venue owner notifications:
    - New booking alert
    - Cancellation alert

Day 26-28: Venue Dashboard (B2B SaaS)
  - Venue owner login (separate auth role)
  - Dashboard pages:
    - Overview: today's bookings, this week's revenue, rating trend
    - Bookings: list of all bookings, confirm/reject, mark completed/no-show
    - Reviews: view all reviews, respond to reviews
    - Profile: update venue info, photos, menu, hours
    - Analytics (Pro tier): busiest hours chart, popular dishes, customer demographics
  - Subscription gate:
    - Free: basic profile + reviews
    - Starter (₹999/mo): bookings + basic analytics
    - Pro (₹2,999/mo): full analytics + WhatsApp marketing + featured listing
```

---

## 2. MONETIZATION IMPLEMENTATION DETAILS

### Revenue Stream 1: Booking Commission (Day 1 Revenue)

```
Flow:
  User books table → Razorpay checkout (₹200 deposit)
  → Razorpay Route splits:
     - 85% (₹170) → venue's Razorpay account (linked)
     - 15% (₹30) → your Razorpay account
  → On arrival: deposit deducted from bill
  → No-show: deposit kept (venue keeps 85%, you keep 15%)

Setup needed:
  - Razorpay account (KYC: PAN + Aadhaar + bank)
  - Razorpay Route enabled (apply via dashboard)
  - Each venue needs linked Razorpay account OR bank details for settlement
  - MVP shortcut: collect full payment, settle to venues weekly via bank transfer
```

### Revenue Stream 2: Venue SaaS Subscription

```
Tiers:
  Free:
    - Basic venue profile on platform
    - Receive bookings
    - View reviews

  Starter (₹999/month):
    - Everything in Free
    - Booking management dashboard
    - Respond to reviews
    - Basic analytics (bookings/week, rating trend)
    - WhatsApp booking confirmations

  Pro (₹2,999/month):
    - Everything in Starter
    - Advanced analytics (peak hours, customer demographics, popular dishes)
    - WhatsApp marketing (send promos to opted-in customers)
    - Featured listing (1 week/month)
    - Priority support

Implementation:
  - Razorpay Subscriptions API
  - subscription_tier field on venues table
  - Feature gating in dashboard UI based on tier
  - Upgrade prompt when accessing Pro features on Starter
```

### Revenue Stream 3: Event Ticketing

```
Flow:
  Event listed → User buys ticket (₹499)
  → Razorpay payment
  → Split: 85% to organizer, 15% to you
  → QR code ticket generated
  → WhatsApp delivery
  → Scan at venue door

Implementation:
  - Generate QR code with booking ID (qrcode npm package)
  - Venue/organizer gets scanner page (simple camera → verify QR)
  - Post-event settlement
```

### Revenue Stream 4: Featured Listings

```
Venue pays ₹2,000-5,000/month to appear:
  - "Tonight's Top Pick" banner on home feed
  - Top of search results for their cuisine/area
  - Highlighted card in explore view
  - featured_until timestamp on venues table

Implementation:
  - Admin sets featured flag + expiry
  - Query sorts: featured first, then by relevance
  - Stripe/Razorpay one-time payment or included in Pro subscription
```

### Revenue Stream 5: Curated Experience Packages

```
You create packages like:
  "Triplicane Night Out" — ₹999/person
    - 8 PM: Biryani at Al Taj (₹300 allocated)
    - 9:30 PM: Dessert at Basha Halwa (₹150 allocated)
    - 10:30 PM: Marina Beach walk (free)
    - Total venue cost: ₹450 → you keep ₹549 (55% margin!)

Implementation:
  - packages table: { id, title, venues[], price, your_margin }
  - Package detail page with itinerary
  - One-click booking → books all venues
  - WhatsApp itinerary delivery
```

---

## 3. COST BREAKDOWN

### Monthly Costs at MVP (0-1K users)

| Service | Plan | Cost |
|---------|------|------|
| Supabase | Free tier | ₹0 |
| Vercel | Free tier | ₹0 |
| Google Maps | Free $200 credit | ₹0 |
| Cloudinary | Free tier | ₹0 |
| PostHog | Free tier | ₹0 |
| Domain (nytout.in) | Annual | ~₹800/year (~₹67/month) |
| Gupshup WhatsApp | Per message | ~₹500/month (est. 500 messages) |
| Claude API | Haiku usage | ~₹1,000/month |
| **TOTAL** | | **~₹1,567/month** |

### Monthly Costs at Growth (1K-10K users)

| Service | Plan | Cost |
|---------|------|------|
| Supabase | Pro ($25) | ₹2,100 |
| Vercel | Pro ($20) | ₹1,680 |
| Google Maps | Usage-based | ₹3,000-5,000 |
| Cloudinary | Plus ($89) | ₹7,500 |
| PostHog | Free (still under 1M events) | ₹0 |
| Gupshup WhatsApp | ~5,000 messages | ₹4,000 |
| Claude API | Mixed Haiku/Sonnet | ₹5,000 |
| Domain | Annual | ₹67 |
| **TOTAL** | | **~₹23,000-25,000/month** |

### Break-Even Math

```
To cover ₹25,000/month costs:

Option A: Booking commissions only
  - ₹30 commission per booking
  - Need: 834 bookings/month (~28/day)
  - With 50 venues, each getting ~17 bookings/month = realistic

Option B: Venue subscriptions only
  - ₹999/month Starter plan
  - Need: 25 paying venues
  - With 50 onboarded venues, 50% conversion = 25 venues = break-even

Option C: Mixed (realistic)
  - 15 venue subscriptions × ₹999 = ₹14,985
  - 400 bookings × ₹30 = ₹12,000
  - Total: ₹26,985 → profitable
  - This is achievable by month 4-5
```

---

## 4. LAUNCH PLAN

### Pre-Launch (Weeks 1-4, BEFORE writing code)

```
Week 1: Instagram + WhatsApp
  - Create @nytout.chennai Instagram
  - Post 1: "10 spots open past midnight in Chennai"
  - Post 2: "Best biryani at 11 PM — Triplicane edition"
  - Post 3: "Friday night plans that don't need alcohol"
  - Create WhatsApp Community (limit: 1,024 members)
  - Share in personal networks, college groups, tech company groups

Week 2: Content Machine
  - Daily "Tonight's Vibe" WhatsApp message (3 recommendations)
  - Instagram reels: "Hidden Gem" series — visit a spot, shoot 30-sec reel
  - "Would you go here?" polls on Instagram stories
  - Track: which content gets most engagement → those are your features

Week 3: First Food Walk
  - "NytOut Triplicane Late Night Walk" — ₹299/person, max 25
  - Route: 4-5 stops (biryani → street food → dessert → chai → beach)
  - Document everything → Instagram content for weeks
  - Collect attendee info → first user database

Week 4: Venue Partnerships
  - Walk into 20 restaurants in Triplicane + Royapettah
  - Pitch: "We have 500+ followers looking for places like yours.
    Free listing on our app. Interested?"
  - Collect: photos, menu, hours, phone number, WhatsApp
  - 70% will say yes to free listing
  - Track who asks about paid features → your first subscribers
```

### Launch (Week 5-8, building + soft launch)

```
Week 5-6: Build Phase 0 + Phase 1 (foundation + venue discovery)
  - Ship basic PWA: venue map, list, filters, "Open Now", detail pages
  - Seed with 30-50 real venues (data from Week 4 walks)

Week 7: Soft Launch
  - Share PWA link in WhatsApp community
  - "We built something! Try it and tell us what's broken"
  - Collect feedback aggressively
  - Fix top 5 issues same day

Week 8: Public Launch
  - Instagram announcement: "NytOut is live"
  - WhatsApp blast to community
  - Ask early users to share with friends
  - Instagram collab with local food bloggers (offer free food walk tickets)
  - Target: 500 app installs in first week
```

### Growth (Month 3-6)

```
Month 3: Add reviews + events + booking
  - Reviews drive repeat visits (check if your review got upvotes)
  - Events add non-food use case
  - Booking = first revenue

Month 4: Venue dashboard + subscriptions
  - Onboard 10 paying venues
  - Show them booking analytics → justify subscription

Month 5: Experience packages + AI planner
  - "Plan my Friday night" AI feature → differentiation
  - Curated packages → higher margins

Month 6: Expansion prep
  - Hyderabad research trips
  - Playbook documented
  - Hire 1 city launcher (freelance, commission-based)
```

---

## 5. KEY METRICS TO TRACK

| Metric | Target (Month 1) | Target (Month 3) | Target (Month 6) |
|--------|-----------------|-----------------|-----------------|
| App installs | 500 | 3,000 | 10,000 |
| Monthly active users | 200 | 1,500 | 5,000 |
| Venues listed | 50 | 150 | 300 |
| Paying venues | 0 | 15 | 50 |
| Monthly bookings | 0 | 200 | 1,000 |
| Monthly revenue | ₹0 | ₹25,000 | ₹1,50,000 |
| Reviews submitted | 50 | 500 | 2,000 |
| Instagram followers | 1,000 | 5,000 | 15,000 |
| WhatsApp community | 300 | 1,000 | 3,000 |

---

## 6. RISKS & MITIGATIONS

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Venues refuse to list | No supply | Start with free listings. They have zero risk. Bring them customers first. |
| Users don't leave reviews | No content moat | Gamify: "Trusted Reviewer" badge, leaderboard, free food walk tickets for top reviewers |
| Zomato copies the feature | Competition | Community moat. Zomato can't fake trust. Your reviews are from YOUR community. |
| Google Maps costs spike | Margin hit | Cache aggressively. Use static maps for list view. Switch to Mapbox if needed. |
| Low booking volume | No revenue | Diversify: food walks (₹10K/week), venue subscriptions (₹999/month), brand deals |
| Chicken-and-egg: no users = no venues, no venues = no users | Dead platform | Content-first approach. Instagram/WhatsApp community is your user base BEFORE app exists. Venues join because audience exists. |

---

## 7. WHAT MAKES THIS DEFENSIBLE

1. **Community reviews** — can't be copied overnight. Every review is earned.
2. **Venue relationships** — you walked in, shook hands, took photos. That's a moat.
3. **"Clean Kitchen Verified"** — nobody else does this. Your team inspects. Your badge means something.
4. **Cultural understanding** — you KNOW what this community needs. Generic platforms don't.
5. **Content** — food walk photos, hidden gem reels, "Tonight's Vibe" — all original.
6. **Data** — over time, you know: which venues are busy when, what food trends, what events work. This data is gold for venues.

---

## 8. IMMEDIATE NEXT STEPS

```
TODAY:
  1. Create @nytout.chennai Instagram account
  2. Create NytOut WhatsApp Community
  3. Post first content: "5 places open past midnight in Chennai"

THIS WEEK:
  4. Visit 10 venues in Triplicane. Take photos. Get info.
  5. Plan first food walk for next Saturday

NEXT WEEK:
  6. Start building: `npx create-next-app@latest nytout`
  7. Set up Supabase project
  8. Build venue discovery (map + list + "Open Now")
  9. Seed with real venue data from walks

IN 2 WEEKS:
  10. Soft launch PWA to WhatsApp community
  11. Iterate based on feedback
  12. Host food walk, document for Instagram
```

---

## Summary: The NytOut Formula

**Problem**: "What should we do tonight?" has no good answer for people
who don't revolve around alcohol.

**Solution**: Curated, verified, late-night food + culture + experiences
platform. Implicitly values-aligned without being exclusionary.

**Revenue**: Commission on bookings (15%) + Venue SaaS (₹999-2,999/mo) +
Event tickets (15%) + Experience packages (20% margin) + Featured listings.

**Moat**: Community reviews + venue relationships + "Clean Kitchen Verified" +
cultural understanding + original content.

**Tech**: Next.js 15 + Supabase + Google Maps + Razorpay + Gupshup + Claude API.
~₹1,500/month to start. Break-even at 25 paying venues.

**Expansion**: Chennai → Hyderabad → Mumbai → Lucknow → Delhi → Malaysia → UAE → UK → US.
200M+ addressable market in India alone.

Build the infrastructure. Take a cut of every transaction. Design the game.
