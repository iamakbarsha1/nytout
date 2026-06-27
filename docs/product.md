# NytOut — Product

## The Problem

Chennai has a growing late-night food and culture scene, but discovery is broken. People rely on scattered Instagram stories, WhatsApp forwards, and word-of-mouth. No single platform curates alcohol-free social experiences — food, events, culture — in one place.

**Core insight**: Zomato = delivery + reviews. BookMyShow = event tickets. Party Hunt = alcohol-centric nightlife. **NytOut = "What should we do tonight?" for people who don't revolve around alcohol.** Nobody owns this positioning.

---

## User Personas

| Persona | Profile | Core Need |
|---------|---------|-----------|
| **Faizan** (24, engineer, OMR) | Wants Friday night out with friends, doesn't drink | "Show me what's open now near me, no alcohol required" |
| **Priya** (28, marketing, Anna Nagar) | Women friend groups, safety-conscious | "Women-safe, well-lit, good vibe with real reviews from women" |
| **Ahmed Uncle** (45, restaurant owner, Triplicane) | Can't afford Zomato ads (₹15K/mo) | "Bring me more customers — I'll pay ₹999/mo if it works" |
| **Sneha** (20, college student, Adyar) | Under 21, can't enter bars | "Cool things this weekend that aren't bars" |
| **Rahul & Meera** (32, married, Velachery) | Date night / family outing | "New places, family-friendly, no-smoking, safe" |

---

## Core Features

### MVP (Build Now)

| Feature | Description | Priority |
|---------|------------|---------|
| **Open Now** | Real-time filter showing only currently-open venues. Accuracy maintained by team verification + user reports + owner updates. | Killer feature |
| **Venue Discovery** | Map + list view. Filters: cuisine, area, vibe, price range, trust badges. PostGIS geo queries. | Core |
| **Venue Detail** | Photo gallery, menu, reviews, trust badges, operating hours, "Book a Table" (WhatsApp redirect MVP) | Core |
| **Tonight's Vibe Feed** | Real-time feed: check-ins, trending venues, new events, staff picks. Location-aware. | Core |
| **Search** | Full-text across venues, events, cuisines, areas. PostgreSQL tsvector. | Core |
| **Reviews** | Multi-dimensional: Food, Ambiance, Service, Safety (1-5 each). Visit type context. Photos. | Core |
| **Events** | Comedy, food walks, music, workshops. RSVP. Calendar integration. | Phase 3 |
| **Table Booking** | In-app booking form + Razorpay deposit. WhatsApp confirmation. | Phase 4 |

### Post-MVP

| Feature | Description |
|---------|------------|
| **Group Planning** | Share plan link → friends vote → majority wins → auto-book |
| **AI Evening Planner** | Claude API: "Plan my Friday night" → venue + activity suggestions |
| **Curated Packages** | "Triplicane Night Out" — dinner + dessert + beach walk, one-click book |
| **Venue Dashboard** | B2B SaaS — bookings, analytics, WhatsApp marketing, featured listings |
| **Night Rides** | Curated driving routes, convoy mode, pit stop suggestions, safety features |

---

## Trust Badge System (The Moat)

| Badge | Meaning | How Verified |
|-------|---------|-------------|
| Clean Kitchen Verified | Hygiene inspected, meets standards (implicit halal check embedded) | NytOut team physical visit every 6 months |
| Family Friendly | Safe for kids, appropriate environment | Community votes + team verification |
| Women Safe | Well-lit, good staff behavior, safe location | Women reviewers rate safety 4+/5 across 10+ reviews |
| Late Night Verified | Actually open past 10 PM | Team confirms + check-in data |
| Community Favorite | Top-rated by NytOut users | Auto: 4.5+ rating, 50+ reviews |

---

## The "No Alcohol" Strategy

- Bars and pubs are **never listed** — not filtered out, simply never onboarded
- Platform default: everything is alcohol-free (no badge needed)
- Lifestyle features are **off by default**, opt-in via Settings:
  - Prayer times widget
  - Nearby prayer spaces on map
  - Ramadan mode (suhoor/iftar spots + timing-aware)
- Marketing: "Find your vibe tonight — food, culture, experiences" (never "halal/no alcohol")

**Result**: Muslim users say "Finally, an app for me." Non-Muslim users say "Cool late-night food app." Five audiences. One product. Zero controversy.

---

## Key User Flows

### "Where to eat tonight?" (Primary)
```
Open app → Tonight's Vibe feed
  → Tap "Open Now" toggle
  → Browse by cuisine / area
  → Tap venue card → photos, reviews, menu
  → "Book a Table" → WhatsApp deeplink opens
  → After visit: prompted to leave review
```

### "What's happening this weekend?"
```
Events tab → filter by date/type/area
  → Tap event → details, who's going, price
  → "Book" → payment or external redirect
  → Added to calendar
  → Day-of reminder via WhatsApp
```

---

## Competitive Positioning

| vs | Their Weakness | NytOut Strength |
|----|---------------|----------------|
| Zomato | Late-night data unreliable. Bar-heavy. No experiences. | "Open Now" accuracy. Trust badges. Experiences. |
| Swiggy Dineout | Table booking only. No events. No social. | Curated. Community reviews. Events + experiences. |
| BookMyShow | Events only. No food. Transactional. | Food + events in one flow. Social layer. |
| Party Hunt | Alcohol-first. Excludes 40%+ of population. | Inclusive by default. Broader audience. |
| Instagram | Discovery random. No booking. Ephemeral. | Structured data. Reviews. Booking. Persistent. |

---

## Moat Timeline

```
Month 1-3:  CONTENT moat — Instagram posts, food walk photos, venue data
Month 3-6:  COMMUNITY moat — reviews, check-ins, WhatsApp members
Month 6-12: RELATIONSHIP moat — venue owners depend on you for customers
Month 12-24: DATA moat — you know what's popular, when, where, who visits
Month 24+:  NETWORK moat — users → reviews → venues → users (flywheel)
```

---

## Design Principles

1. **One-thumb reachable** — everything within thumb reach on mobile. Bottom nav, bottom sheets.
2. **3-tap rule** — open app → find venue → take action in 3 taps max.
3. **Show, don't tell** — photos > descriptions. Stars > paragraphs. Badges > explanations.
4. **Contextual** — 9 PM Friday shows "Tonight's Vibe". Rainy day shows indoor spots.
5. **Share-first** — every screen generates a WhatsApp-ready share card.
6. **Offline-aware** — cached venue data with "Last updated X ago" notice when offline.
