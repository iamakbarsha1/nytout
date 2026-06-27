# NytOut — Expansion Plan

## City Wave Roadmap

```
Wave 1 (Month 1-6):   Chennai ONLY — prove the model
Wave 2 (Month 6-12):  India Tier-1 — Hyderabad, Bangalore, Mumbai
Wave 3 (Month 12-18): India Tier-2 — Lucknow, Delhi, Kolkata, Kochi
Wave 4 (Month 18-24): Southeast Asia — Kuala Lumpur, Jakarta, Singapore
Wave 5 (Month 24-30): Middle East — Dubai, Riyadh, Jeddah, Doha
Wave 6 (Month 30-36): Europe — London, Birmingham, Paris, Berlin
Wave 7 (Month 36-42): North America — New York, Toronto, Chicago, Houston
```

---

## 6-Week City Launch Playbook

```
Week 1: Research
  - Visit city 3-5 days. Map late-night food scene.
  - Identify 5 key neighborhoods.
  - Find 5-10 local food bloggers/influencers.

Week 2: Content Seeding
  - Create @nytout.[city] Instagram.
  - Post 5 "best late night food" listicles.
  - Start city WhatsApp community.

Week 3: Venue Onboarding
  - Walk into 30-50 restaurants/cafes.
  - Pitch free listing. Collect photos, menu, hours.
  - Identify 5 premium venues willing to pay.

Week 4: Data Entry + Localization
  - Seed venue data into platform (add city to cities table).
  - Configure payment provider for country.
  - Translate UI strings if new language.

Week 5: Soft Launch
  - Beta link to WhatsApp community.
  - 7-day feedback sprint. Fix top issues.
  - Host first food walk in city.

Week 6: Public Launch
  - Instagram announcement + blogger partnerships.
  - Target: 200 installs, 30 reviews in week 1.
```

---

## City Launcher Role

- **Type**: Freelance, 20 hrs/week
- **Pay**: ₹15K/month base + ₹500/venue onboarded + 5% of city booking revenue
- **Profile**: Local food blogger, knows the city, comfortable pitching restaurants, can take food photos, 22-30 age, hustler mentality

---

## Payment Providers by Country

| Country | Provider | Key Payment Methods |
|---------|---------|-------------------|
| India | Razorpay | UPI, Cards, Netbanking, Wallets |
| Malaysia | Stripe + FPX | FPX, Cards, GrabPay, Touch 'n Go |
| Indonesia | Xendit | GoPay, OVO, Dana, Cards |
| Singapore | Stripe | Cards, PayNow, GrabPay |
| UAE | Stripe | Cards, Apple Pay |
| Saudi Arabia | Stripe + HyperPay | Mada, Cards, Apple Pay, STC Pay |
| UK/EU | Stripe | Cards, SEPA, Klarna, Apple Pay |
| US/Canada | Stripe | Cards, Apple Pay, ACH |
| Nigeria | Paystack | Cards, Bank Transfer, Mobile Money |

### Commission Structure by Region

| Region | Booking | Event | Venue Subscription |
|--------|---------|-------|-------------------|
| India | 15% | 15% | ₹999-2,999/mo |
| SE Asia | 12% | 12% | RM 49-149/mo |
| Middle East | 10% | 10% | AED 99-299/mo |
| Europe | 10% | 10% | £19-59/mo |
| North America | 10% | 10% | $19-59/mo |

---

## Localization (i18n)

**Framework**: next-intl

| Wave | Languages |
|------|-----------|
| 1 | English (LTR) |
| 2 | Hindi, Tamil, Telugu, Kannada (LTR) |
| 3 | Malay, Bahasa Indonesia (LTR) |
| 4 | Arabic (RTL) |
| 5 | French, German, Turkish (LTR) |
| 6 | Urdu (RTL) |

RTL handled via Tailwind logical properties (`ps-`, `pe-`, `ms-`, `me-`).

---

## Multi-Region Database Strategy

```
Phase 1 (Chennai):     Single Neon project — ap-south-1 (Mumbai)
Phase 2 (India):       Same project + read replicas
Phase 3 (SE Asia):     Second Neon project — ap-southeast-1 (Singapore)
Phase 4+ (Global):     Neon multi-region branches OR migrate to CockroachDB
```

---

## Regulatory Notes

| Requirement | India | EU/UK | UAE/Saudi | US |
|------------|-------|-------|-----------|-----|
| Data privacy | IT Act + DPDP 2023 | GDPR | PDPL / DIFC | CCPA |
| Cookie consent | Basic notice | Explicit opt-in | Basic notice | CCPA opt-out |
| Tax | GST 18% on services | VAT 20% (UK) | VAT 5% (UAE) | Sales tax (state-by-state) |

GDPR checklist before EU launch: cookie consent banner, privacy policy in all EU languages, user data export, right to deletion, Neon project in EU region, Data Protection Officer.

---

## Global Settlement

```
India:
  User pays INR → Razorpay Route → Venue 85% INR, NytOut 15% INR
  Settlement: T+2 days to Indian bank account

Global (Stripe):
  User pays local currency → Stripe Connected Account split
  → Venue 88% (settled locally)
  → NytOut 12% → USD → Stripe Atlas US account (Mercury bank)
  → Transfer to India via Wise (0.5-1% FX)
  → Report as FEMA-compliant foreign income
```

Stripe Atlas setup: US LLC registration (~$500 one-time). Consolidates all global revenue in USD.
