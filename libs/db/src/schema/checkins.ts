import {
  pgTable,
  uuid,
  text,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { users } from "./users";
import { venues } from "./venues";

export const vibeTagEnum = pgEnum("vibe_tag", [
  "buzzing",
  "chill",
  "empty",
  "crowded",
  "romantic",
]);

export const checkins = pgTable("checkins", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  user_id: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  venue_id: uuid("venue_id")
    .references(() => venues.id)
    .notNull(),
  vibe_tag: vibeTagEnum("vibe_tag"),
  note: text("note"),
  photo_url: text("photo_url"),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
