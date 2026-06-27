import { ilike, and, eq } from "drizzle-orm";
import { venues, events, nightRoutes } from "@nytout/db";
import type { Database } from "@nytout/db";

type SearchType = "venue" | "event" | "ride";

export async function globalSearch(
  db: Database,
  { query, types, limit }: { query: string; types: SearchType[]; limit: number }
) {
  const [venueResults, eventResults, rideResults] = await Promise.all([
    types.includes("venue")
      ? db
          .select()
          .from(venues)
          .where(
            and(eq(venues.status, "active"), ilike(venues.name, `%${query}%`))
          )
          .limit(limit)
      : Promise.resolve([]),
    types.includes("event")
      ? db
          .select()
          .from(events)
          .where(ilike(events.title, `%${query}%`))
          .limit(limit)
      : Promise.resolve([]),
    types.includes("ride")
      ? db
          .select()
          .from(nightRoutes)
          .where(ilike(nightRoutes.name, `%${query}%`))
          .limit(limit)
      : Promise.resolve([]),
  ]);

  return {
    venues: venueResults,
    events: eventResults,
    rides: rideResults,
  };
}

export async function getSuggestions(
  db: Database,
  { query, limit }: { query: string; limit: number }
) {
  const items = await db
    .select({ id: venues.id, name: venues.name, type: venues.category })
    .from(venues)
    .where(and(eq(venues.status, "active"), ilike(venues.name, `${query}%`)))
    .limit(limit);
  return { items };
}
