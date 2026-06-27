import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { geography } from "./helpers";
import { users } from "./users";
import { nightRoutes } from "./night-routes";

export const vehicleTypeEnum = pgEnum("vehicle_type", [
  "car",
  "bike",
  "any",
]);

export const rideEventStatusEnum = pgEnum("ride_event_status", [
  "upcoming",
  "ongoing",
  "completed",
  "cancelled",
]);

export const rideEvents = pgTable("ride_events", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  route_id: uuid("route_id")
    .references(() => nightRoutes.id)
    .notNull(),
  organizer_id: uuid("organizer_id")
    .references(() => users.id)
    .notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  starts_at: timestamp("starts_at", { withTimezone: true }).notNull(),
  meeting_point: text("meeting_point").notNull(),
  meeting_location: geography("meeting_location"),
  max_riders: integer("max_riders"),
  spots_remaining: integer("spots_remaining"),
  vehicle_type: vehicleTypeEnum("vehicle_type").notNull(),
  rsvp_count: integer("rsvp_count").default(0).notNull(),
  status: rideEventStatusEnum("status").default("upcoming").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
