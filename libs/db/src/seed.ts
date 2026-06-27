/**
 * Seed script — 10 Chennai late-night venues.
 * Run: DATABASE_URL=... tsx libs/db/src/seed.ts
 */
import { sql } from "drizzle-orm";
import { createDb } from "./client";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) throw new Error("DATABASE_URL is required");

const db = createDb(DATABASE_URL);

const venues = [
  {
    name: "Murugan Idli Shop",
    slug: "murugan-idli-shop-tnagar",
    category: "restaurant",
    city: "Chennai",
    area: "T. Nagar",
    address: "77, GN Chetty Rd, T. Nagar, Chennai 600017",
    description:
      "Legendary idli chain open till midnight. Iconic filter coffee and fluffy idlis.",
    price_range: 1,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: true,
    is_community_favorite: true,
    lat: 13.0333,
    lng: 80.2326,
    hours: {
      mon: { open: "05:30", close: "23:30" },
      tue: { open: "05:30", close: "23:30" },
      wed: { open: "05:30", close: "23:30" },
      thu: { open: "05:30", close: "23:30" },
      fri: { open: "05:30", close: "00:00" },
      sat: { open: "05:30", close: "00:00" },
      sun: { open: "06:00", close: "23:00" },
    },
  },
  {
    name: "Amethyst Café",
    slug: "amethyst-cafe-royapettah",
    category: "cafe",
    city: "Chennai",
    area: "Royapettah",
    address: "6, Padmavathy Rd, Royapettah, Chennai 600014",
    description:
      "Chennai's most beloved heritage café in a colonial bungalow. Artisan coffee, open courtyard.",
    price_range: 2,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: false,
    is_community_favorite: true,
    lat: 13.0601,
    lng: 80.2617,
    hours: {
      mon: { open: "09:00", close: "22:30" },
      tue: { open: "09:00", close: "22:30" },
      wed: { open: "09:00", close: "22:30" },
      thu: { open: "09:00", close: "22:30" },
      fri: { open: "09:00", close: "22:30" },
      sat: { open: "09:00", close: "22:30" },
      sun: { open: "10:00", close: "21:30" },
    },
  },
  {
    name: "Hot Breads",
    slug: "hot-breads-tnagar",
    category: "cafe",
    city: "Chennai",
    area: "T. Nagar",
    address: "18, Usman Rd, T. Nagar, Chennai 600017",
    description:
      "Chennai's favourite bakery-café chain. Fresh bakes, savoury snacks, milkshakes.",
    price_range: 1,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: true,
    is_community_favorite: true,
    lat: 13.0405,
    lng: 80.2340,
    hours: {
      mon: { open: "07:00", close: "23:00" },
      tue: { open: "07:00", close: "23:00" },
      wed: { open: "07:00", close: "23:00" },
      thu: { open: "07:00", close: "23:00" },
      fri: { open: "07:00", close: "23:30" },
      sat: { open: "07:00", close: "23:30" },
      sun: { open: "07:30", close: "22:30" },
    },
  },
  {
    name: "Anjappar Chettinad",
    slug: "anjappar-chettinad-anna-nagar",
    category: "restaurant",
    city: "Chennai",
    area: "Anna Nagar",
    address: "AF 27, 3rd Avenue, Anna Nagar, Chennai 600040",
    description:
      "Authentic Chettinad cuisine with signature pepper chicken and kuzhi paniyarams.",
    price_range: 2,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: true,
    is_community_favorite: true,
    lat: 13.0839,
    lng: 80.2101,
    hours: {
      mon: { open: "11:00", close: "23:30" },
      tue: { open: "11:00", close: "23:30" },
      wed: { open: "11:00", close: "23:30" },
      thu: { open: "11:00", close: "23:30" },
      fri: { open: "11:00", close: "00:00" },
      sat: { open: "11:00", close: "00:00" },
      sun: { open: "11:00", close: "23:00" },
    },
  },
  {
    name: "Blue Tokai Coffee Roasters",
    slug: "blue-tokai-nungambakkam",
    category: "cafe",
    city: "Chennai",
    area: "Nungambakkam",
    address: "15, College Rd, Nungambakkam, Chennai 600006",
    description:
      "Specialty coffee roasters. Single-origin pour-overs, cold brews, and coworking vibe.",
    price_range: 2,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: false,
    is_community_favorite: false,
    lat: 13.0616,
    lng: 80.2411,
    hours: {
      mon: { open: "08:00", close: "22:00" },
      tue: { open: "08:00", close: "22:00" },
      wed: { open: "08:00", close: "22:00" },
      thu: { open: "08:00", close: "22:00" },
      fri: { open: "08:00", close: "22:30" },
      sat: { open: "08:00", close: "22:30" },
      sun: { open: "09:00", close: "21:00" },
    },
  },
  {
    name: "Rayar's Mess",
    slug: "rayars-mess-mylapore",
    category: "restaurant",
    city: "Chennai",
    area: "Mylapore",
    address: "77, Appu St, near Kapaleeshwarar Temple, Mylapore, Chennai 600004",
    description:
      "100-year-old mess serving fluffy idlis and vadai at dawn. Opens at 5:30 AM.",
    price_range: 1,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: false,
    is_community_favorite: true,
    lat: 13.0358,
    lng: 80.2688,
    hours: {
      mon: { open: "05:30", close: "12:00" },
      tue: { open: "05:30", close: "12:00" },
      wed: { open: "05:30", close: "12:00" },
      thu: { open: "05:30", close: "12:00" },
      fri: { open: "05:30", close: "12:00" },
      sat: { open: "05:30", close: "13:00" },
      sun: { open: "05:30", close: "13:00" },
    },
  },
  {
    name: "Pista House",
    slug: "pista-house-tnagar",
    category: "dessert",
    city: "Chennai",
    area: "T. Nagar",
    address: "45, South Usman Rd, T. Nagar, Chennai 600017",
    description:
      "Famous for Hyderabadi sweets and pastries. Badam halwa and double ka meetha after midnight.",
    price_range: 1,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: true,
    is_community_favorite: false,
    lat: 13.0415,
    lng: 80.2328,
    hours: {
      mon: { open: "10:00", close: "01:00" },
      tue: { open: "10:00", close: "01:00" },
      wed: { open: "10:00", close: "01:00" },
      thu: { open: "10:00", close: "01:00" },
      fri: { open: "10:00", close: "01:00" },
      sat: { open: "10:00", close: "01:30" },
      sun: { open: "10:00", close: "01:00" },
    },
  },
  {
    name: "Cream Centre",
    slug: "cream-centre-alwarpet",
    category: "restaurant",
    city: "Chennai",
    area: "Alwarpet",
    address: "3, CIT Colony 4th Cross St, Alwarpet, Chennai 600018",
    description:
      "Multi-cuisine family restaurant with iconic Sizzlers. Late-night dining staple since the 90s.",
    price_range: 2,
    is_family_friendly: true,
    is_women_safe: true,
    is_late_night_verified: true,
    is_community_favorite: true,
    lat: 13.0327,
    lng: 80.2596,
    hours: {
      mon: { open: "12:00", close: "23:30" },
      tue: { open: "12:00", close: "23:30" },
      wed: { open: "12:00", close: "23:30" },
      thu: { open: "12:00", close: "23:30" },
      fri: { open: "12:00", close: "00:00" },
      sat: { open: "12:00", close: "00:00" },
      sun: { open: "12:00", close: "23:30" },
    },
  },
  {
    name: "Velankanni Nadar Mess",
    slug: "velankanni-nadar-mess-adyar",
    category: "street_food",
    city: "Chennai",
    area: "Adyar",
    address: "12, Gandhi Nagar, Adyar, Chennai 600020",
    description:
      "No-frills mess for dosas and appams. Packed post-midnight by nightshift workers and college students.",
    price_range: 1,
    is_family_friendly: true,
    is_women_safe: false,
    is_late_night_verified: true,
    is_community_favorite: false,
    lat: 13.0067,
    lng: 80.2556,
    hours: {
      mon: { open: "06:00", close: "11:00" },
      tue: { open: "06:00", close: "11:00" },
      wed: { open: "06:00", close: "11:00" },
      thu: { open: "06:00", close: "11:00" },
      fri: { open: "21:00", close: "04:00" },
      sat: { open: "21:00", close: "04:00" },
      sun: { open: "06:00", close: "11:00" },
    },
  },
  {
    name: "Shisha Sky Lounge",
    slug: "shisha-sky-lounge-omr",
    category: "shisha_lounge",
    city: "Chennai",
    area: "OMR",
    address: "Sholinganallur Junction, OMR, Chennai 600119",
    description:
      "Rooftop shisha lounge overlooking OMR. Fruit flavours, mocktails, and city skyline views till 2 AM.",
    price_range: 3,
    is_family_friendly: false,
    is_women_safe: true,
    is_late_night_verified: true,
    is_community_favorite: false,
    lat: 12.9009,
    lng: 80.2279,
    hours: {
      mon: { open: "18:00", close: "02:00" },
      tue: { open: "18:00", close: "02:00" },
      wed: { open: "18:00", close: "02:00" },
      thu: { open: "18:00", close: "02:00" },
      fri: { open: "17:00", close: "02:30" },
      sat: { open: "17:00", close: "02:30" },
      sun: { open: "17:00", close: "01:00" },
    },
  },
];

async function seed() {
  console.log(`Seeding ${venues.length} Chennai venues...`);

  for (const v of venues) {
    const { lat, lng, hours, ...rest } = v;
    await db.execute(sql`
      INSERT INTO venues (
        name, slug, category, city, area, address, description,
        price_range, status, is_family_friendly, is_women_safe,
        is_late_night_verified, is_community_favorite, operating_hours, location
      ) VALUES (
        ${rest.name},
        ${rest.slug},
        ${rest.category}::venue_category,
        ${rest.city},
        ${rest.area},
        ${rest.address},
        ${rest.description},
        ${rest.price_range},
        'active'::venue_status,
        ${rest.is_family_friendly},
        ${rest.is_women_safe},
        ${rest.is_late_night_verified},
        ${rest.is_community_favorite},
        ${JSON.stringify(hours)}::jsonb,
        ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography
      )
      ON CONFLICT (slug) DO NOTHING
    `);
    console.log(`  ✓ ${rest.name}`);
  }

  console.log("Done.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
