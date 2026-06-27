# NytOut — Project Blueprint PART 1
# Problem, Users, Features

---

## 1. THE PROBLEM (Why This Needs to Exist)

### Problem Statement
Chennai has a growing late-night food and culture scene, but discovery is broken.
People rely on scattered Instagram stories, WhatsApp forwards, and word-of-mouth
to find what's happening tonight. No single platform curates clean, alcohol-free
social experiences — food, events, culture — in one place.

### Specific Pain Points We Solve

| # | Pain Point | Who Feels It | Current "Solution" | Why It Fails |
|---|-----------|-------------|-------------------|-------------|
| 1 | "Where to eat after 10 PM?" | Everyone | Google Maps / Zomato | Shows closed places, no "open now" reliability, no vibe info |
| 2 | "What's happening tonight?" | Young professionals, students | Instagram stories, WhatsApp groups | Scattered, no single feed, miss events, no booking |
| 3 | "Is this place good for families/women?" | Families, women groups | Ask friends, read Zomato reviews | No trust signals, reviews don't filter for safety/vibe |
| 4 | "I want to go out but don't drink" | Sober-curious, health-conscious, Muslims, under-21 | Stay home or go to bars awkwardly | No platform celebrates alcohol-free social life |
| 5 | "How do I get more customers at night?" | Restaurant/cafe owners | Zomato ads (expensive), Instagram (inconsistent) | ₹15K+/month for Zomato ads, low ROI for small venues |
| 6 | "I want to try something new, not just dinner" | Experience seekers | BookMyShow (events only), Google (generic) | No combo of food + activity + culture in one flow |
| 7 | "Group plans always fall apart" | Friend groups (4-10 people) | WhatsApp chaos | No group booking, no shared planning, no suggestions |

### The Core Insight
Zomato = food delivery + restaurant reviews (utility-first, alcohol-inclusive)
BookMyShow = event tickets (transactional, no food/social)
Party Hunt = nightlife discovery (alcohol-centric)

**NytOut = "What should we do tonight?" for people who don't revolve around alcohol.**

Nobody owns this positioning.

---

## 2. USER PERSONAS

### Persona 1: Faizan (24, Software Engineer, OMR)
- Works at TCS/Infosys, lives in Sholinganallur
- Wants to go out Friday night with 3-4 friends
- Doesn't drink, but doesn't want to "sit at home"
- Currently: asks WhatsApp group, gets 10 different opinions, ends up at same biryani place
- **Needs**: "Show me what's happening tonight near me that doesn't require alcohol"
- **Willing to pay**: ₹299-499 for curated experience, booking convenience

### Persona 2: Priya (28, Marketing Manager, Anna Nagar)
- Goes out with women friends 2-3x/month
- Cares about safety, ambiance, Instagram-worthy spots
- Currently: scrolls Zomato for 30 min, picks something random, disappointed half the time
- **Needs**: "Women-safe, well-lit, good vibe places with real reviews from women"
- **Willing to pay**: ₹499-999 for curated night-out package

### Persona 3: Ahmed Uncle (45, Restaurant Owner, Triplicane)
- Runs a biryani spot, open till midnight
- Gets customers through word-of-mouth only
- Can't afford Zomato ads (₹15K/month)
- Doesn't know how to use Instagram marketing
- **Needs**: "Bring me more customers. I'll pay ₹999/month if it works"
- **Willing to pay**: ₹999-2,999/month for proven customer flow

### Persona 4: Sneha (20, College Student, Adyar)
- Under 21, can't enter bars/pubs
- Wants fun weekend plans — comedy, food walks, game nights
- Very active on Instagram, shares everything
- **Needs**: "Cool things to do this weekend that aren't bars"
- **Willing to pay**: ₹199-299 per event/experience

### Persona 5: Rahul & Meera (32, Married Couple, Velachery)
- Want date night or family outing
- Need family-friendly, no-smoking, clean places
- Currently: rotate between same 5 restaurants
- **Needs**: "New places to try that are safe for us and our kid"
- **Willing to pay**: ₹499-799 for curated package

---

## 3. CORE FEATURES (MVP vs Future)

### MVP Features (Month 2-3 Build)

#### F1: Venue Discovery (The Map)
- Map view showing food spots, cafes, dessert places, experience venues
- List view with cards (photo, name, rating, cuisine, distance, open/closed)
- **"Open Now"** — real-time filter, THE killer feature. Shows only places currently open
- Cuisine filters: Biryani, Arabian, Mughlai, South Indian, Chinese, Desserts, Street Food, Cafe
- Area filters: Triplicane, Royapettah, Anna Nagar, T Nagar, OMR, ECR, Nungambakkam
- Vibe filters: "Chill", "Buzzing", "Family", "Date Night", "Late Night"
- Each venue card shows:
  - Name, photos (user-uploaded + owner-uploaded)
  - Rating (NytOut community rating, NOT Zomato import)
  - Operating hours with "Open Now" / "Closing Soon" / "Closed" badge
  - Price range (₹, ₹₹, ₹₹₹)
  - Distance from user
  - Trust badges: "Family Friendly", "Women Safe", "Clean Kitchen Verified"
  - Top 3 dishes (community voted)

#### F2: Venue Detail Page
- Photo gallery (swipeable)
- Full menu (PDF or structured)
- Community reviews with photos
- "Best time to visit" (crowd data)
- "Best dishes" (community voted)
- Location + directions (Google Maps deeplink)
- "Book a Table" button (WhatsApp redirect in MVP, in-app later)
- "Share with friends" (WhatsApp + Instagram story share card)
- Similar venues ("You might also like")

#### F3: Tonight's Vibe Feed
- Chronological + algorithmic feed showing:
  - "X just checked in at Y" (social proof)
  - "New event tonight: Comedy at Z"
  - "Hidden gem discovered: ABC in Triplicane"
  - "Trending tonight: Biryani spots" (based on check-ins)
  - Staff picks: "Our pick for tonight"
- Pull-to-refresh
- Location-aware: shows nearby activity first

#### F4: Events & Experiences Listing
- Upcoming events: comedy shows, food walks, music nights, workshops
- Event detail: date, time, venue, price, booking link
- "Interested" / "Going" (social — see which friends are going)
- Ticket booking (redirect to external in MVP, in-app later)
- Calendar integration (add to Google Calendar)

#### F5: User Profiles & Reviews
- Sign up via Google / Phone OTP
- Profile: name, photo, areas of interest, food preferences
- Review system: rating (1-5) + text + photos
- "Trusted Reviewer" badge (after 10+ quality reviews)
- Review feed: see friends' reviews
- Bookmarks: save venues for later

#### F6: Search
- Text search across venues, events, cuisines, areas
- Voice search (future)
- Smart suggestions: "biryani near me open now" → instant results
- Recent searches

### Post-MVP Features (Month 4-8)

#### F7: In-App Table Booking
- Select date, time, party size
- See real-time table availability (venue dashboard integration)
- Prepay deposit (refundable on arrival) via Razorpay
- Confirmation via WhatsApp
- Reminder 2 hours before
- No-show tracking

#### F8: Group Planning ("Plan a Night")
- Create a plan → invite friends via WhatsApp/link
- Everyone votes on venue/activity
- Majority wins → auto-book
- Split bill calculator
- Shared checklist ("who's driving?", "who's bringing cake?")

#### F9: Curated Packages
- "Friday Night Out" — dinner at X + dessert at Y + comedy at Z
- "Date Night" — rooftop cafe + heritage walk
- "Bro Night" — biryani + cricket screening + late-night chai
- One-click book entire package
- 20% markup = your margin

#### F10: Venue Dashboard (B2B SaaS)
- Venue owner login
- See bookings, reviews, analytics
- Respond to reviews
- Update menu, photos, hours
- Send WhatsApp promotions to past visitors (opt-in)
- View insights: busiest hours, popular dishes, customer demographics
- Featured listing purchase

#### F11: Opt-In Lifestyle Features (Settings Toggle)
- Prayer times widget
- Nearby prayer spaces on map
- "Clean Kitchen Verified" detailed info
- Seasonal features (Ramadan mode: suhoor/iftar spots, timing-aware)
- These are OFF by default. User opts in via Settings.

#### F12: AI Recommendations
- "Plan my evening" — tell AI your vibe, budget, group size, area
- AI suggests: venue + activity + dessert spot
- One-click book the plan
- Learns from your history

#### F13: Night Rides (Car/Bike Cruising)
- **Curated Night Routes**: scenic drives with ratings — ECR coastal, Marina loop, OMR expressway, Mahabalipuram run
  - Each route: distance, estimated time, road quality rating, traffic density (empty/moderate/busy)
  - Photo spots along route (Instagram-worthy viewpoints, bridges, waterfronts)
  - Weather-aware: "Perfect driving weather tonight" vs "Wet roads, drive safe"
- **Ride Planning**:
  - Pick route → set time → invite friends via WhatsApp link
  - Meeting point selector (landmark-based: "Shell petrol bunk, OMR Thoraipakkam")
  - Convoy mode: friends see each other on map (opt-in live location sharing)
  - Pit stop suggestions: chai stalls, 24/7 fuel stations, late-night dhabas along route
- **Ride Events (Community)**:
  - "Saturday Midnight Ride — ECR to Mahabalipuram" (organized group rides)
  - Bike meetups at specific spots (Royal Enfield groups, superbike clubs)
  - Car enthusiast meets (parking lot meetups, car shows)
  - Capacity cap for safety, RSVP via app
- **Pit Stop Integration**:
  - Route auto-suggests NytOut-listed food spots along the way
  - "Ride + Dine" packages: scenic route ending at a late-night restaurant
  - Filter pit stops by: open now, cuisine, vibe, distance from route
- **Safety Features**:
  - Share live route with emergency contact (one-tap)
  - SOS button → sends location to emergency contact + nearest police station
  - Road condition reports from community (pothole, construction, police checkpoint)
  - "Ride Safe" badge for users who complete safety checklist
- **Vehicle Profiles**:
  - Add your ride: car/bike, make, model (optional — community flex)
  - Route recommendations based on vehicle type (bike-friendly vs car-friendly)
  - Fuel cost estimator per route

---

## 4. TRUST & VERIFICATION SYSTEM (The Moat)

### Badges (How We Build Trust Without Saying "Halal")

| Badge | What It Means | How We Verify |
|-------|--------------|---------------|
| Clean Kitchen Verified | Kitchen inspected, meets hygiene standards | NytOut team visits, checks, photographs kitchen |
| Family Friendly | Safe for kids, appropriate environment | Community votes + team verification |
| Women Safe | Well-lit, good staff behavior, safe location | Women reviewers rate safety 4+/5 consistently |
| Late Night Verified | Actually open past 10 PM (not lying about hours) | Team confirms + user reports |
| Community Favorite | Top-rated by NytOut users | Algorithm: 4.5+ rating, 50+ reviews |
| Owner Responsive | Venue owner actively manages profile | Response rate to reviews > 80% |

### How "Clean Kitchen Verified" Works (The Implicit Halal Check)
1. NytOut team visits venue
2. Checks: kitchen cleanliness, ingredient sourcing, food handling
3. During this process, team naturally verifies meat sourcing (halal or not)
4. Badge awarded based on overall cleanliness + sourcing standards
5. No mention of "halal" anywhere — badge says "Clean Kitchen Verified"
6. Community members understand what this means
7. Re-verification every 6 months

---

## 5. USER FLOWS

### Flow 1: "Where should I eat tonight?" (Primary)
```
Open app
  → See "Tonight's Vibe" feed (default view)
  → Tap "Open Now" (filters to currently open venues)
  → Browse by cuisine or area
  → Tap venue card
  → See photos, reviews, menu
  → Tap "Book a Table" → WhatsApp opens with pre-filled message
  → OR tap "Directions" → Google Maps opens
  → After visit: prompted to leave review + photos
```

### Flow 2: "What's happening this weekend?" (Events)
```
Open app
  → Tap "Events" tab
  → See upcoming events (comedy, food walks, music, workshops)
  → Filter by date / type / area
  → Tap event
  → See details, who's going, price
  → Tap "Book" → payment/redirect
  → Added to calendar
  → Day-of reminder via WhatsApp
```

### Flow 3: "Plan a night out with friends" (Group)
```
Open app
  → Tap "Plan a Night" (post-MVP)
  → Select: date, budget, group size, vibe
  → AI suggests 3 plans (dinner + activity combos)
  → Share plan link with friends on WhatsApp
  → Friends vote
  → Winner auto-booked
  → Everyone gets confirmation
```

### Flow 4: Venue Owner Onboarding
```
NytOut team visits restaurant
  → Takes photos, collects menu, verifies hours
  → Creates venue profile on platform
  → Gives owner login credentials
  → Owner can: update menu, respond to reviews, see analytics
  → After 50 bookings: pitch subscription for advanced features
```

---

See PART 2 for Technical Architecture, Database Schema, API Design.
See PART 3 for Build Phases, Timeline, Monetization Implementation.
