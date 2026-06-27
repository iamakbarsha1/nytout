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

export const userRoleEnum = pgEnum("user_role", [
  "user",
  "venue_owner",
  "admin",
]);

export const users = pgTable("users", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: varchar("email", { length: 255 }).unique().notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  avatar_url: text("avatar_url"),
  bio: text("bio"),
  role: userRoleEnum("role").default("user").notNull(),
  preferred_areas: text("preferred_areas")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  food_preferences: text("food_preferences")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  prayer_times: boolean("prayer_times").default(false).notNull(),
  nearby_prayer_spaces: boolean("nearby_prayer_spaces")
    .default(false)
    .notNull(),
  ramadan_mode: boolean("ramadan_mode").default(false).notNull(),
  review_count: integer("review_count").default(0).notNull(),
  is_trusted_reviewer: boolean("is_trusted_reviewer")
    .default(false)
    .notNull(),
  city: varchar("city", { length: 50 }).default("chennai").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
