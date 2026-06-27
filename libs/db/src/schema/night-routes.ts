import {
  pgTable,
  uuid,
  varchar,
  text,
  smallint,
  integer,
  numeric,
  timestamp,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const trafficDensityEnum = pgEnum("traffic_density", [
  "empty",
  "light",
  "moderate",
]);

export const routeTypeEnum = pgEnum("route_type", [
  "scenic",
  "highway",
  "coastal",
  "city",
]);

export const nightRoutes = pgTable("night_routes", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  description: text("description"),
  city: varchar("city", { length: 50 }).notNull(),
  area: varchar("area", { length: 100 }).notNull(),
  distance_km: numeric("distance_km", { precision: 5, scale: 1 }).notNull(),
  estimated_minutes: integer("estimated_minutes").notNull(),
  road_quality: smallint("road_quality").notNull(),
  traffic_density: trafficDensityEnum("traffic_density").notNull(),
  route_type: routeTypeEnum("route_type").notNull(),
  vehicle_types: text("vehicle_types")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  waypoints: jsonb("waypoints")
    .default(sql`'[]'::jsonb`)
    .notNull(),
  photo_spots: jsonb("photo_spots")
    .default(sql`'[]'::jsonb`)
    .notNull(),
  pit_stop_venue_ids: uuid("pit_stop_venue_ids")
    .array()
    .default(sql`'{}'::uuid[]`)
    .notNull(),
  cover_photo_url: text("cover_photo_url"),
  photos: text("photos")
    .array()
    .default(sql`'{}'::text[]`)
    .notNull(),
  avg_rating: numeric("avg_rating", { precision: 2, scale: 1 }),
  review_count: integer("review_count").default(0).notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
