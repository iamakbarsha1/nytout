import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  integer,
  smallint,
  numeric,
  timestamp,
  jsonb,
  index,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { geography } from "./helpers";
import { users } from "./users";

export const venueCategoryEnum = pgEnum("venue_category", [
  "restaurant",
  "cafe",
  "dessert",
  "street_food",
  "experience",
  "cultural_space",
  "shisha_lounge",
  "game_cafe",
  "rooftop",
]);

export const venueStatusEnum = pgEnum("venue_status", [
  "active",
  "pending",
  "inactive",
]);

export const venues = pgTable(
  "venues",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    owner_id: uuid("owner_id").references(() => users.id),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).unique().notNull(),
    description: text("description"),
    category: venueCategoryEnum("category").notNull(),
    cuisine_tags: text("cuisine_tags")
      .array()
      .default(sql`'{}'::text[]`)
      .notNull(),
    city: varchar("city", { length: 50 }).notNull(),
    area: varchar("area", { length: 100 }).notNull(),
    address: text("address").notNull(),
    location: geography("location"),
    phone: varchar("phone", { length: 20 }),
    whatsapp: varchar("whatsapp", { length: 20 }),
    website: text("website"),
    operating_hours: jsonb("operating_hours"),
    price_range: smallint("price_range"),
    is_clean_kitchen_verified: boolean("is_clean_kitchen_verified")
      .default(false)
      .notNull(),
    is_family_friendly: boolean("is_family_friendly")
      .default(false)
      .notNull(),
    is_women_safe: boolean("is_women_safe").default(false).notNull(),
    is_late_night_verified: boolean("is_late_night_verified")
      .default(false)
      .notNull(),
    is_community_favorite: boolean("is_community_favorite")
      .default(false)
      .notNull(),
    verified_at: timestamp("verified_at", { withTimezone: true }),
    avg_rating: numeric("avg_rating", { precision: 2, scale: 1 }),
    review_count: integer("review_count").default(0).notNull(),
    bookmark_count: integer("bookmark_count").default(0).notNull(),
    checkin_count: integer("checkin_count").default(0).notNull(),
    cover_photo_url: text("cover_photo_url"),
    photos: text("photos")
      .array()
      .default(sql`'{}'::text[]`)
      .notNull(),
    menu_pdf_url: text("menu_pdf_url"),
    status: venueStatusEnum("status").default("pending").notNull(),
    is_featured: boolean("is_featured").default(false).notNull(),
    google_place_id: varchar("google_place_id", { length: 100 }),
    created_at: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    // GiST index on location for spatial queries
    index("venues_location_idx").using("gist", table.location),
    // Composite indexes for common queries
    index("venues_city_category_idx").on(table.city, table.category),
    index("venues_city_area_idx").on(table.city, table.area),
    // Slug lookup
    index("venues_slug_idx").on(table.slug),
    // GIN index on cuisine_tags for array containment queries
    index("venues_cuisine_tags_idx").using("gin", table.cuisine_tags),
  ]
);
