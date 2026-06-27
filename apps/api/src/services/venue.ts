import { eq, and, desc, lt, ilike, sql } from "drizzle-orm";
import { venues, bookmarks } from "@nytout/db";
import type { Database } from "@nytout/db";

export async function listVenues(
  db: Database,
  {
    cursor,
    limit,
    category,
    area,
  }: { cursor?: string; limit: number; category?: string; area?: string }
) {
  const where = [eq(venues.status, "active")];
  if (category) where.push(eq(venues.category, category as any));
  if (area) where.push(eq(venues.area, area));
  if (cursor) where.push(lt(venues.created_at, new Date(cursor)));

  const rows = await db
    .select()
    .from(venues)
    .where(and(...where))
    .orderBy(desc(venues.created_at))
    .limit(limit + 1);

  let nextCursor: string | null = null;
  if (rows.length > limit) {
    nextCursor = rows.pop()!.created_at.toISOString();
  }
  return { items: rows, nextCursor };
}

export async function getVenueBySlug(db: Database, slug: string) {
  const [venue] = await db
    .select()
    .from(venues)
    .where(and(eq(venues.slug, slug), eq(venues.status, "active")))
    .limit(1);
  return venue ?? null;
}

export async function getNearbyVenues(
  db: Database,
  {
    lat,
    lng,
    radiusKm,
    limit,
  }: { lat: number; lng: number; radiusKm: number; limit: number }
) {
  const radiusM = radiusKm * 1000;
  const result = await db.execute(sql`
    SELECT id, name, slug, category, area, address, city,
           avg_rating, review_count, cover_photo_url, price_range,
           is_family_friendly, is_women_safe, is_late_night_verified,
           is_community_favorite,
           ST_Distance(
             location,
             ST_MakePoint(${lng}, ${lat})::geography
           ) AS distance_m
    FROM venues
    WHERE status = 'active'
      AND location IS NOT NULL
      AND ST_DWithin(
            location,
            ST_MakePoint(${lng}, ${lat})::geography,
            ${radiusM}
          )
    ORDER BY distance_m ASC
    LIMIT ${limit}
  `);
  return { items: result.rows };
}

export async function searchVenues(
  db: Database,
  { query, limit }: { query: string; limit: number }
) {
  const items = await db
    .select()
    .from(venues)
    .where(and(eq(venues.status, "active"), ilike(venues.name, `%${query}%`)))
    .limit(limit);
  return { items };
}

export async function toggleBookmark(
  db: Database,
  {
    venueId,
    userId,
    bookmarked,
  }: { venueId: string; userId: string; bookmarked: boolean }
) {
  if (bookmarked) {
    await db.transaction(async (tx) => {
      await tx
        .insert(bookmarks)
        .values({ venue_id: venueId, user_id: userId })
        .onConflictDoNothing();
      await tx
        .update(venues)
        .set({ bookmark_count: sql`${venues.bookmark_count} + 1` })
        .where(eq(venues.id, venueId));
    });
  } else {
    await db.transaction(async (tx) => {
      await tx
        .delete(bookmarks)
        .where(
          and(eq(bookmarks.venue_id, venueId), eq(bookmarks.user_id, userId))
        );
      await tx
        .update(venues)
        .set({
          bookmark_count: sql`GREATEST(0, ${venues.bookmark_count} - 1)`,
        })
        .where(eq(venues.id, venueId));
    });
  }
  return { success: true };
}

export async function getTrendingVenues(
  db: Database,
  { limit, area }: { limit: number; area?: string }
) {
  const where = [eq(venues.status, "active")];
  if (area) where.push(eq(venues.area, area));

  const items = await db
    .select()
    .from(venues)
    .where(and(...where))
    .orderBy(
      desc(
        sql`${venues.checkin_count} + ${venues.bookmark_count} + ${venues.review_count}`
      )
    )
    .limit(limit);
  return { items };
}
