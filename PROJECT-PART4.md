# NytOut — Project Blueprint PART 4
# Global Expansion, Multi-Currency Payments, Localization

---

## 1. EXPANSION ROADMAP — CITY BY CITY, THEN COUNTRY BY COUNTRY

### Phase Map

```
WAVE 1 (Month 1-6): Chennai ONLY — prove the model
WAVE 2 (Month 6-12): India Tier-1 — Hyderabad, Bangalore, Mumbai
WAVE 3 (Month 12-18): India Tier-2 — Lucknow, Delhi, Kolkata, Kochi
WAVE 4 (Month 18-24): Southeast Asia — Kuala Lumpur, Jakarta, Singapore
WAVE 5 (Month 24-30): Middle East — Dubai, Riyadh, Jeddah, Doha
WAVE 6 (Month 30-36): Europe — London, Birmingham, Paris, Berlin
WAVE 7 (Month 36-42): North America — New York, Toronto, Chicago, Houston
WAVE 8 (Month 42-48): Global — Lagos, Cape Town, Istanbul, Sydney
```

### Why This Order

| Wave | Region | Rationale |
|------|--------|-----------|
| 1 | Chennai | Home turf. Free validation. Know the streets. |
| 2 | India Tier-1 | Same language (English UI), same payment (UPI), massive late-night culture. Hyderabad = biryani capital = instant product-market fit. |
| 3 | India Tier-2 | Lucknow/Delhi = kebab/chaat culture. Hindi UI needed. Same payment infra. |
| 4 | Southeast Asia | Huge Muslim population (Malaysia 60%, Indonesia 87%). Late-night street food culture already exists. MYR/IDR payments. |
| 5 | Middle East | Wealthiest Muslim market. No alcohol in public = platform IS the nightlife. High ARPU. AED/SAR payments. |
| 6 | Europe | Large diaspora communities. Established food scene. GDPR compliance needed. GBP/EUR payments. |
| 7 | North America | Largest addressable market by revenue. Stripe-native. USD/CAD payments. |
| 8 | Global | Emerging markets with fast-growing urban nightlife. Localized payment methods. |

### Addressable Market Per Region

| Region | Muslim Pop | Total Late-Night Market | NytOut Target (Year 1 in region) |
|--------|-----------|------------------------|--------------------------------|
| India | 200M+ | 500M+ urban | 100K users |
| Southeast Asia | 250M+ | 400M+ | 50K users |
| Middle East | 300M+ | 100M+ urban | 30K users |
| Europe | 25M+ | 200M+ | 40K users |
| North America | 5M+ | 150M+ | 30K users |
| Africa/Others | 300M+ | 200M+ | 20K users |

---

## 2. MULTI-REGION ARCHITECTURE

### What Changes When You Go Beyond Chennai

```
SINGLE-CITY MVP:                    MULTI-CITY/GLOBAL:
------------------                  --------------------
One Supabase project         →      Multi-region Supabase OR self-hosted Postgres
Hardcoded "Asia/Kolkata"     →      Dynamic timezone per city
INR only                     →      Multi-currency + FX rates
Razorpay only                →      Payment provider abstraction layer
English only                 →      i18n framework (12+ languages)
One Google Maps config       →      Per-region map provider selection
Chennai seed data            →      City-specific onboarding pipeline
Single domain                →      nytout.in, nytout.my, nytout.ae, nytout.com
India phone OTP              →      Global SMS providers (Twilio)
Gupshup WhatsApp             →      Multi-provider messaging
```

### Database Changes for Multi-City

```sql
-- Add city/country context to venues
ALTER TABLE venues ADD COLUMN city_id UUID REFERENCES cities(id);
ALTER TABLE venues ADD COLUMN country_code TEXT NOT NULL DEFAULT 'IN';
ALTER TABLE venues ADD COLUMN currency TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE venues ADD COLUMN timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata';

-- Cities table
CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,                -- "Chennai"
  slug TEXT UNIQUE NOT NULL,         -- "chennai"
  country_code TEXT NOT NULL,        -- "IN"
  currency TEXT NOT NULL,            -- "INR"
  timezone TEXT NOT NULL,            -- "Asia/Kolkata"
  locale TEXT NOT NULL DEFAULT 'en', -- default language
  supported_locales TEXT[],          -- ['en', 'ta', 'hi']
  bounds JSONB,                      -- map bounding box
  center_lat DECIMAL(10,7),
  center_lng DECIMAL(10,7),
  default_radius_km INT DEFAULT 10,

  -- Payment config
  payment_provider TEXT NOT NULL,    -- 'razorpay', 'stripe', 'paystack'
  payment_config JSONB,             -- provider-specific keys

  -- Messaging config
  messaging_provider TEXT,           -- 'gupshup', 'twilio', 'whatsapp_cloud'

  -- Launch status
  status TEXT DEFAULT 'planned',     -- 'planned', 'scouting', 'onboarding', 'beta', 'live'
  launched_at TIMESTAMPTZ,
  venue_count INT DEFAULT 0,
  user_count INT DEFAULT 0,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Countries table (for regulatory/payment config)
CREATE TABLE countries (
  code TEXT PRIMARY KEY,             -- "IN", "MY", "AE", "GB", "US"
  name TEXT NOT NULL,
  currency TEXT NOT NULL,
  currency_symbol TEXT NOT NULL,     -- "₹", "RM", "د.إ", "£", "$"
  payment_providers TEXT[],          -- ['razorpay', 'stripe']
  primary_payment_provider TEXT,
  vat_rate DECIMAL(5,2),             -- tax rate
  data_residency_required BOOLEAN DEFAULT FALSE,  -- GDPR etc

  -- Regulatory
  requires_food_license BOOLEAN DEFAULT FALSE,
  requires_data_consent BOOLEAN DEFAULT FALSE,
  age_restriction INT,               -- minimum age for app

  -- Feature flags
  whatsapp_available BOOLEAN DEFAULT TRUE,
  sms_fallback_available BOOLEAN DEFAULT TRUE,
  prayer_times_relevant BOOLEAN DEFAULT TRUE,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exchange rates (updated daily via cron)
CREATE TABLE exchange_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_currency TEXT NOT NULL,
  to_currency TEXT NOT NULL,
  rate DECIMAL(15,6) NOT NULL,
  source TEXT DEFAULT 'exchangerate-api',
  fetched_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(from_currency, to_currency)
);
```

### Updated "Open Now" Function (Timezone-Aware)

```sql
CREATE OR REPLACE FUNCTION is_venue_open(
  venue_hours JSONB,
  venue_timezone TEXT,        -- NOW timezone-aware per venue
  check_time TIMESTAMPTZ DEFAULT NOW()
) RETURNS BOOLEAN AS $$
DECLARE
  day_name TEXT;
  day_hours JSONB;
  open_time TIME;
  close_time TIME;
  current_time_val TIME;
BEGIN
  day_name := LOWER(to_char(check_time AT TIME ZONE venue_timezone, 'Dy'));
  current_time_val := (check_time AT TIME ZONE venue_timezone)::TIME;

  day_hours := venue_hours -> day_name;
  IF day_hours IS NULL THEN RETURN FALSE; END IF;

  open_time := (day_hours ->> 'open')::TIME;
  close_time := (day_hours ->> 'close')::TIME;

  IF close_time < open_time THEN
    RETURN current_time_val >= open_time OR current_time_val <= close_time;
  ELSE
    RETURN current_time_val >= open_time AND current_time_val <= close_time;
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;
```

---

## 3. PAYMENT INFRASTRUCTURE — WORLDWIDE

### The Payment Abstraction Layer

One interface, multiple providers. Platform picks provider based on country.

```typescript
// lib/payments/provider.ts

interface PaymentProvider {
  createOrder(params: {
    amount: number;
    currency: string;
    metadata: Record<string, string>;
  }): Promise<{ orderId: string; checkoutUrl?: string }>;

  verifyPayment(params: {
    orderId: string;
    paymentId: string;
    signature: string;
  }): Promise<boolean>;

  createSplitPayment(params: {
    amount: number;
    currency: string;
    splits: Array<{
      accountId: string;
      amount: number;
    }>;
  }): Promise<{ orderId: string }>;

  createSubscription(params: {
    planId: string;
    customerId: string;
  }): Promise<{ subscriptionId: string }>;

  refund(params: {
    paymentId: string;
    amount?: number; // partial refund
  }): Promise<{ refundId: string }>;

  handleWebhook(payload: unknown, signature: string): Promise<WebhookEvent>;
}
```

### Provider Selection by Country

| Country | Primary Provider | Why | Supported Methods | Settlement Currency |
|---------|-----------------|-----|-------------------|-------------------|
| India | **Razorpay** | UPI native, Route for splits, cheapest for INR | UPI, Cards, Netbanking, Wallets | INR |
| Malaysia | **Stripe** + FPX | FPX = Malaysia's UPI. Stripe supports it. | FPX, Cards, GrabPay, Touch 'n Go | MYR |
| Indonesia | **Xendit** | Dominant in ID. Supports GoPay, OVO, Dana | GoPay, OVO, Dana, Cards, VA Transfer | IDR |
| Singapore | **Stripe** | Standard. PayNow via Stripe | Cards, PayNow, GrabPay | SGD |
| UAE | **Stripe** | Full coverage. Apple Pay popular | Cards, Apple Pay, Google Pay | AED |
| Saudi Arabia | **Stripe** + **HyperPay** | Mada (Saudi debit network) mandatory | Mada, Cards, Apple Pay, STC Pay | SAR |
| UK | **Stripe** | Standard. Strong Regulation | Cards, Apple Pay, Google Pay, Open Banking | GBP |
| Germany/EU | **Stripe** | SEPA, Klarna, Giropay all via Stripe | Cards, SEPA, Klarna, Giropay, Apple Pay | EUR |
| US | **Stripe** | Standard | Cards, Apple Pay, Google Pay, ACH | USD |
| Canada | **Stripe** | Standard | Cards, Apple Pay, Google Pay, Interac | CAD |
| Nigeria | **Paystack** | Stripe subsidiary, built for Africa | Cards, Bank Transfer, USSD, Mobile Money | NGN |
| Turkey | **iyzico** | Local provider, mandatory for Turkish market | Cards, BKM Express | TRY |

### Implementation Architecture

```
src/lib/payments/
  index.ts               -- factory: getPaymentProvider(countryCode)
  types.ts               -- PaymentProvider interface, shared types
  providers/
    razorpay.ts          -- India implementation
    stripe.ts            -- Global implementation (US, UK, EU, UAE, MY, SG)
    xendit.ts            -- Indonesia implementation
    paystack.ts          -- Nigeria implementation
    hyperpay.ts          -- Saudi Arabia supplement
  webhooks/
    razorpay.ts          -- webhook handler
    stripe.ts            -- webhook handler
    xendit.ts            -- webhook handler
  utils/
    currency.ts          -- conversion, formatting (₹ vs $ vs RM)
    split.ts             -- commission split calculation per region
    tax.ts               -- VAT/GST calculation per country
```

### Commission Structure by Region

| Region | Booking Commission | Event Ticket | Venue Sub (Local Currency) | Platform Fee |
|--------|-------------------|-------------|---------------------------|-------------|
| India | 15% | 15% | ₹999-2,999/mo | 2% Razorpay |
| SE Asia | 12% | 12% | RM 49-149/mo | 2.9% Stripe |
| Middle East | 10% | 10% | AED 99-299/mo | 2.9% Stripe |
| Europe | 10% | 10% | £19-59/mo | 1.5%+25p Stripe |
| North America | 10% | 10% | $19-59/mo | 2.9%+30c Stripe |
| Africa | 15% | 15% | NGN 4,999-14,999/mo | 1.5% Paystack |

### Multi-Currency Handling

```typescript
// lib/payments/currency.ts

interface CurrencyConfig {
  code: string;        // "INR"
  symbol: string;      // "₹"
  position: 'before' | 'after'; // symbol position
  decimals: number;    // 2 for most, 0 for JPY/KRW
  separator: string;   // "," for thousands
  decimalSep: string;  // "."
}

const CURRENCIES: Record<string, CurrencyConfig> = {
  INR: { code: 'INR', symbol: '₹', position: 'before', decimals: 0, separator: ',', decimalSep: '.' },
  USD: { code: 'USD', symbol: '$', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
  GBP: { code: 'GBP', symbol: '£', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
  EUR: { code: 'EUR', symbol: '€', position: 'after', decimals: 2, separator: '.', decimalSep: ',' },
  AED: { code: 'AED', symbol: 'د.إ', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
  MYR: { code: 'MYR', symbol: 'RM', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
  SAR: { code: 'SAR', symbol: 'ر.س', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
  IDR: { code: 'IDR', symbol: 'Rp', position: 'before', decimals: 0, separator: '.', decimalSep: ',' },
  SGD: { code: 'SGD', symbol: 'S$', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
  NGN: { code: 'NGN', symbol: '₦', position: 'before', decimals: 2, separator: ',', decimalSep: '.' },
};

function formatPrice(amount: number, currencyCode: string): string {
  const config = CURRENCIES[currencyCode];
  const formatted = amount.toFixed(config.decimals)
    .replace(/\B(?=(\d{3})+(?!\d))/g, config.separator);
  return config.position === 'before'
    ? `${config.symbol}${formatted}`
    : `${formatted} ${config.symbol}`;
}
```

### Settlement Flow (How You Get Paid Globally)

```
India:
  User pays in INR → Razorpay → Auto-split (Route) → Venue gets 85% INR, You get 15% INR
  Settlement: T+2 days to your Indian bank account

Global (Stripe):
  User pays in local currency → Stripe → Connected Account split
  → Venue gets 88% local currency (settled locally)
  → You get 12% → converted to USD → Stripe Atlas US account
  Settlement: T+2 days, auto-converted

Why Stripe Atlas:
  - Register US LLC ($500 one-time)
  - Get US bank account (Mercury/SVB)
  - Stripe pays out to US account in USD
  - All global revenue consolidates in one account
  - Transfer to India via Wise (cheapest FX: 0.5-1%)
  - Report as FEMA-compliant foreign income

Alternative (stay fully Indian):
  - Use Razorpay International
  - Accept international cards in INR
  - But: users pay FX markup (bad UX)
  - Better for Indian diaspora than local markets
```

---

## 4. INTERNATIONALIZATION (i18n)

### Language Priority

| Wave | Languages | Direction |
|------|-----------|-----------|
| 1 | English | LTR |
| 2 | Hindi, Tamil, Telugu, Kannada | LTR |
| 3 | Malay, Bahasa Indonesia | LTR |
| 4 | Arabic | **RTL** |
| 5 | French, German, Turkish | LTR |
| 6 | Urdu | **RTL** |

### Implementation: next-intl

```
src/
  i18n/
    config.ts              -- supported locales, default
    request.ts             -- locale detection
  messages/
    en.json                -- English (source of truth)
    hi.json                -- Hindi
    ta.json                -- Tamil
    ar.json                -- Arabic
    ms.json                -- Malay
    id.json                -- Indonesian
    fr.json                -- French
    de.json                -- German
    tr.json                -- Turkish
  app/
    [locale]/              -- locale prefix in URL
      (main)/
        layout.tsx
        page.tsx
```

### What Gets Translated vs What Doesn't

| Content | Translated? | How |
|---------|------------|-----|
| UI labels, buttons, navigation | Yes | i18n JSON files |
| Venue names | No | Original name preserved (brand identity) |
| Venue descriptions | Yes | Owner provides OR Claude API auto-translates |
| Reviews | No | Original language + auto-translate button |
| Event titles | Owner choice | Owner writes in local language |
| System emails/WhatsApp | Yes | Per-locale templates |
| Search | Multi-language | PostgreSQL full-text search with language-specific dictionaries |
| Legal (privacy, terms) | Yes | Professional translation required |

### RTL Support (Arabic/Urdu Markets)

```typescript
// middleware.ts — detect and apply direction
const RTL_LOCALES = ['ar', 'ur', 'he'];

function getDirection(locale: string): 'ltr' | 'rtl' {
  return RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr';
}
```

Tailwind RTL:
```css
/* Use logical properties */
.venue-card {
  @apply ps-4 pe-2 ms-auto;  /* ps = padding-start, pe = padding-end */
}
```

---

## 5. REGULATORY COMPLIANCE BY REGION

| Requirement | India | EU/UK | UAE/Saudi | US/Canada | SE Asia |
|-------------|-------|-------|-----------|-----------|---------|
| Data privacy law | IT Act 2000 + DPDP Act 2023 | GDPR | PDPL (Saudi), DIFC (UAE) | CCPA (California), PIPEDA | PDPA (SG/MY) |
| Data residency | No strict requirement | Users can request deletion | Saudi requires local storage | No federal requirement | SG requires notification |
| Cookie consent | Basic notice | Explicit opt-in banner | Basic notice | CCPA opt-out | Varies |
| Payment compliance | PCI-DSS via Razorpay | PCI-DSS + SCA (3DS) | PCI-DSS | PCI-DSS | PCI-DSS |
| Food business license | FSSAI (for food walks) | Local food safety regs | Municipality license | Health dept permits | Varies |
| Age verification | None required | GDPR: 16+ (or parental consent) | None | COPPA: 13+ | Varies |
| Tax collection | GST 18% on services | VAT (20% UK, varies EU) | VAT 5% (UAE), 15% (Saudi) | Sales tax varies by state | GST/SST varies |

### GDPR Implementation Checklist (Required for EU/UK Launch)

```
Before EU launch:
  [ ] Cookie consent banner (opt-in, not opt-out)
  [ ] Privacy policy in all EU languages
  [ ] Data Processing Agreement (DPA) with Supabase, Stripe, etc.
  [ ] User data export (DSAR — download my data)
  [ ] Right to deletion (delete my account + all data)
  [ ] Data retention policy (auto-delete inactive accounts after 2 years)
  [ ] Supabase project in EU region (eu-west-1)
  [ ] Appoint Data Protection Officer (can be outsourced, ~€200/month)
  [ ] Register with ICO (UK) / local DPA (EU)
```

---

## 6. CITY LAUNCH PLAYBOOK (Repeatable Process)

Every new city follows same 6-week process:

```
WEEK 1: Research
  - Visit city for 3-5 days
  - Map late-night food scene (neighborhoods, timing, culture)
  - Identify 5 key neighborhoods (equivalent of Triplicane/Royapettah)
  - Find local food bloggers/influencers (5-10)
  - Identify competitor gaps in that city
  - Document: what's different about nightlife here?

WEEK 2: Content Seeding
  - Create @nytout.[city] Instagram
  - Post 5 "best late night food" listicles
  - Start WhatsApp community for city
  - Collaborate with 2-3 local food influencers
  - Track engagement: which content pops?

WEEK 3: Venue Onboarding
  - Walk into 30-50 restaurants/cafes
  - Pitch free listing
  - Collect: photos, menu, hours, owner contact
  - Identify 5 premium venues willing to pay
  - Run first "Clean Kitchen" inspections

WEEK 4: Data Entry + Localization
  - Seed all venue data into platform
  - Add city to cities table
  - Configure payment provider for country
  - Translate UI strings if new language
  - Set up local WhatsApp/SMS templates

WEEK 5: Soft Launch
  - Beta link to WhatsApp community
  - Feedback collection (7-day sprint)
  - Fix top issues
  - Host first food walk in city

WEEK 6: Public Launch
  - Instagram announcement
  - Local food blogger partnerships (free food walk tickets)
  - WhatsApp blast
  - Monitor: installs, DAU, bookings, reviews
  - Target: 200 installs, 30 reviews in week 1

POST-LAUNCH:
  - Hire local City Launcher (freelance/part-time)
  - Commission-based: ₹X per venue onboarded + % of city revenue
  - Weekly content from City Launcher
  - Monthly city performance review
```

### City Launcher Role

```
Title: NytOut City Launcher — [City Name]
Type: Freelance / Part-time (20 hrs/week)
Pay: ₹15K/month base + ₹500 per venue onboarded + 5% of city booking revenue

Responsibilities:
  - Onboard 10+ venues/month
  - Create 3 Instagram posts/week (local content)
  - Manage city WhatsApp community
  - Organize 2 food walks/month
  - Handle "Clean Kitchen" inspections
  - Report weekly metrics

Hiring Profile:
  - Local food blogger / Instagram creator
  - Knows the city's food scene intimately
  - Comfortable walking into restaurants and pitching
  - Can take good food photos
  - Age 22-30, hustler mentality
```

---

## 7. GLOBAL TECH STACK UPGRADES

### When to Upgrade What

| Trigger | Current | Upgrade To | Why |
|---------|---------|-----------|-----|
| 10K+ users | Supabase Free | Supabase Pro ($25/mo) | Hit row limits |
| 50K+ users | Supabase Pro | Supabase Team ($599/mo) OR self-hosted | Need read replicas |
| 100K+ users | Single Supabase project | Multi-region Postgres (Neon/CockroachDB) | Latency for global users |
| EU launch | Supabase US region | + Supabase EU region | GDPR data residency |
| Middle East launch | Google Maps | + local alternatives | Some regions block Google services |
| 500K+ users | Vercel Free/Pro | Vercel Enterprise OR Cloudflare Pages | Edge performance, cost |
| Native app demand | PWA only | React Native (Expo) | Push notifications, camera, background GPS |
| 1M+ users | Cloudinary Free | Self-hosted (imgproxy + S3) | Cost optimization |

### Multi-Region Database Strategy

```
Phase 1 (Chennai only):
  Single Supabase project — ap-south-1 (Mumbai)

Phase 2 (India expansion):
  Same Supabase project — read replicas if needed

Phase 3 (SE Asia):
  Second Supabase project in ap-southeast-1 (Singapore)
  OR migrate to Neon with multi-region

Phase 4 (Global):
  Options:
  A) Neon Postgres — branch per region, global read replicas
  B) CockroachDB — truly distributed, auto-replication
  C) PlanetScale — MySQL but excellent multi-region
  D) Supabase self-hosted on Fly.io — deploy near users

  Recommended: Neon (keeps Postgres, PostGIS works, serverless scaling)
```

### Messaging Provider by Region

| Region | Primary | Fallback | Cost |
|--------|---------|----------|------|
| India | Gupshup (WhatsApp) | MSG91 (SMS) | ₹0.50-0.88/msg |
| SE Asia | WhatsApp Cloud API | Twilio SMS | $0.005-0.08/msg |
| Middle East | WhatsApp Cloud API | Twilio SMS | $0.03-0.07/msg |
| Europe | WhatsApp Cloud API | Twilio SMS / Email | $0.04-0.09/msg |
| US/Canada | Twilio SMS | Email (SendGrid) | $0.0079/SMS |
| Africa | WhatsApp Cloud API | Africa's Talking SMS | $0.005-0.03/msg |

---

## 8. GLOBAL REVENUE PROJECTIONS

### Year 1 (Chennai Only)

```
Month 6: ₹50K/month
Month 12: ₹2L/month
Annual: ~₹12L (~$14K)
```

### Year 2 (India 4 Cities + KL Beta)

```
Revenue per mature city: ₹2-3L/month
4 Indian cities: ₹8-12L/month
KL beta: RM 5K/month (~₹1L)
Annual: ~₹1.2Cr (~$140K)
```

### Year 3 (8 Cities, 4 Countries)

```
India (6 cities): ₹20L/month
SE Asia (2 cities): ₹5L/month
Middle East (1 city): ₹8L/month (high ARPU)
Annual: ~₹4Cr (~$480K)
```

### Year 5 Target (20+ Cities, 8+ Countries)

```
Revenue: $2-5M ARR
Users: 500K-1M MAU
Venues: 5,000+
Team: 15-25 people
Funding: Series A candidate OR profitable bootstrap
```

---

See PART 5 for Feature Engineering Deep Dive, Pain Point Resolution, and Build Methodology.
