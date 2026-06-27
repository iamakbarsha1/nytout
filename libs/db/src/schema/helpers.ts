import { customType } from "drizzle-orm/pg-core";

/**
 * PostGIS geography(Point, 4326) custom type for Drizzle ORM.
 * Stores lat/lng as WGS84 geography points.
 */
export const geography = customType<{
  data: { lat: number; lng: number };
  driverParam: string;
}>({
  dataType() {
    return "geography(Point, 4326)";
  },
  toDriver(value) {
    return `SRID=4326;POINT(${value.lng} ${value.lat})`;
  },
  fromDriver(value) {
    // PostGIS returns WKB hex, parse with ST_AsText in queries
    return value as unknown as { lat: number; lng: number };
  },
});
