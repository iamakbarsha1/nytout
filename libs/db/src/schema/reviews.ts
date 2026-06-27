import {
  pgTable,
  uuid,
  text,
  smallint,
  integer,
  date,
  timestamp,
  unique,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { users } from "./users";
import { venues } from "./venues";

export const visitTypeEnum = pgEnum("visit_type", [
  "solo",
  "couple",
  "friends",
  "family",
]);

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    user_id: uuid("user_id")
      .references(() => users.id)
      .notNull(),
    venue_id: uuid("venue_id")
      .references(() => venues.id)
      .notNull(),
    rating: smallint("rating").notNull(),
    text: text("text"),
    photos: text("photos")
      .array()
      .default(sql`'{}'::text[]`)
      .notNull(),
    food_rating: smallint("food_rating"),
    ambiance_rating: smallint("ambiance_rating"),
    service_rating: smallint("service_rating"),
    safety_rating: smallint("safety_rating"),
    visit_type: visitTypeEnum("visit_type"),
    visited_at: date("visited_at"),
    helpful_count: integer("helpful_count").default(0).notNull(),
    owner_response: text("owner_response"),
    owner_responded_at: timestamp("owner_responded_at", {
      withTimezone: true,
    }),
    created_at: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [unique("reviews_user_venue_uniq").on(table.user_id, table.venue_id)]
);
