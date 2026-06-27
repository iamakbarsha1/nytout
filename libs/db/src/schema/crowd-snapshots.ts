import {
  pgTable,
  uuid,
  integer,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { venues } from "./venues";

export const crowdDensityEnum = pgEnum("crowd_density", [
  "empty",
  "low",
  "moderate",
  "buzzing",
  "packed",
]);

export const crowdSnapshots = pgTable("crowd_snapshots", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  venue_id: uuid("venue_id")
    .references(() => venues.id)
    .notNull(),
  density: crowdDensityEnum("density").notNull(),
  checkin_count: integer("checkin_count").default(0).notNull(),
  computed_at: timestamp("computed_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
