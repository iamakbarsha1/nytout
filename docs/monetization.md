# NytOut — Monetization

## Revenue Streams

### 1. Booking Commission (Day-1 Revenue)

```
User books table → Razorpay checkout (₹200 deposit)
  → Razorpay Route auto-split:
     85% (₹170) → venue's Razorpay account
     15% (₹30)  → NytOut Razorpay account
  → On arrival: deposit deducted from bill
  → No-show: deposit kept (same split)
```

**Event tickets**: same 15% commission split.

MVP shortcut (before Razorpay Route setup): "Book a Table" = WhatsApp deeplink. Zero payment infra. Works immediately.

---

### 2. Venue SaaS Subscription

| Tier | Price | Features |
|------|-------|---------|
| Free | ₹0 | Basic listing, receive bookings, view reviews |
| Starter | ₹999/month | + Booking dashboard, respond to reviews, basic analytics, WhatsApp confirmations |
| Pro | ₹2,999/month | + Advanced analytics, WhatsApp marketing to opted-in customers, featured listing (1 week/month), priority support |

Implementation: Razorpay Subscriptions API. `subscription_tier` field on `venues` table. Feature-gated in dashboard.

---

### 3. Featured Listings

- Venue appears as "Tonight's Top Pick" banner on home feed
- Top of search results for their cuisine/area
- ₹2,000-5,000/month (or included in Pro subscription)
- `is_featured` + `featured_until` on venues table

---

### 4. Experience Packages

Human-curated itineraries:
```
"Triplicane Night Out" — ₹999/person
  8:00 PM: Biryani at Al Taj        (₹300 allocated)
  9:30 PM: Dessert at Basha Halwa   (₹150 allocated)
  10:30 PM: Marina Beach walk       (free)
  Venue cost: ₹450 → NytOut keeps ₹549 (55% margin)
```

One-click books everything. WhatsApp itinerary delivery. This is high-margin post-MVP.

---

## Cost Breakdown

### At MVP (0-1K users)

| Service | Cost |
|---------|------|
| Neon Postgres | Free tier |
| Upstash Redis | Free tier |
| Vercel | Free tier |
| Railway | Free tier (500h/month) |
| Cloudinary / S3 | Free tier |
| PostHog | Free (1M events/month) |
| Domain (nytout.in) | ~₹800/year (~₹67/month) |
| Gupshup WhatsApp | ~₹500/month (~500 messages) |
| Claude API (Haiku) | ~₹1,000/month |
| **TOTAL** | **~₹1,567/month** |

### At Growth (1K-10K users)

| Service | Cost |
|---------|------|
| Neon Pro | ~₹2,100/month |
| Vercel Pro | ~₹1,680/month |
| Railway | ~₹800/month |
| Cloudinary Plus | ~₹7,500/month |
| WhatsApp (~5K messages) | ~₹4,000/month |
| Claude API | ~₹5,000/month |
| **TOTAL** | **~₹21,000-25,000/month** |

---

## Break-Even Math

```
To cover ₹25,000/month:

Option A — Subscriptions only:
  25 venues × ₹999/month Starter = ₹24,975 ✓
  (achievable with 50 onboarded venues at 50% conversion)

Option B — Commissions only:
  834 bookings/month × ₹30 = ₹25,020 ✓
  (50 venues × 17 bookings/month = 850 — realistic)

Option C — Mixed (realistic by Month 4-5):
  15 venues × ₹999 = ₹14,985
  400 bookings × ₹30 = ₹12,000
  Total: ₹26,985 → profitable
```

---

## Revenue Projections

| Milestone | Target |
|-----------|--------|
| Month 6 | ₹50K/month |
| Month 12 | ₹2L/month |
| Year 1 (Chennai) | ~₹12L (~$14K) |
| Year 2 (4 Indian cities + KL beta) | ~₹1.2Cr (~$140K) |
| Year 3 (8 cities, 4 countries) | ~₹4Cr (~$480K) |
| Year 5 (20+ cities, 8+ countries) | $2-5M ARR |

---

## Venue Onboarding Strategy

**Rule**: Prove value before charging. Never ask for money first.

```
1. NytOut team walks into restaurant
2. "We have 2,000 people looking for places like yours. Free listing."
3. Team takes photos, collects menu, verifies hours
4. Creates profile → owner gets login via WhatsApp
5. Owner sees first bookings → "Want the dashboard? ₹999/month"
```

---

## Razorpay Setup Checklist

- [ ] Create Razorpay account
- [ ] KYC: PAN + Aadhaar + bank account (2-3 days)
- [ ] Apply for Razorpay Route (split payments)
- [ ] Each venue needs linked Razorpay account OR bank details
- [ ] MVP shortcut: collect full payment, settle to venues weekly via bank transfer
- [ ] Test end-to-end: UPI → split → settlement
