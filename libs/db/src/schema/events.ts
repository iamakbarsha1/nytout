import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  integer,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { geography } from "./helpers";
import { users } from "./users";
import { venues } from "./venues";

export const eventCategoryEnum = pgEnum("event_category", [
  "comedy",
  "music",
  "food_walk",
  "workshop",
  "cultural",
  "art",
  "sports_screening",
  "meetup",
  "night_ride",
]);

export const eventStatusEnum = pgEnum("event_status", [
  "upcoming",
  "ongoing",
  "completed",
  "cancelled",
]);

export const bookingTypeEnum = pgEnum("booking_type", [
  "external",
  "in_app",
]);

export const events = pgTable("events", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  venue_id: uuid("venue_id").references(() => venues.id),
  organizer_id: uuid("organizer_id")
    .references(() => users.id)
    .notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  description: text("description"),
  category: eventCategoryEnum("category").notNull(),
  cover_photo_url: text("cover_photo_url"),
  photos: text("photos")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  starts_at: timestamp("starts_at", { withTimezone: true }).notNull(),
  ends_at: timestamp("ends_at", { withTimezone: true }),
  location_name: varchar("location_name", { length: 200 }),
  location_address: text("location_address"),
  location: geography("location"),
  city: varchar("city", { length: 50 }).notNull(),
  is_free: boolean("is_free").default(true).notNull(),
  price: integer("price"),
  max_capacity: integer("max_capacity"),
  spots_remaining: integer("spots_remaining"),
  booking_url: text("booking_url"),
  booking_type: bookingTypeEnum("booking_type"),
  interested_count: integer("interested_count").default(0).notNull(),
  going_count: integer("going_count").default(0).notNull(),
  status: eventStatusEnum("status").default("upcoming").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
