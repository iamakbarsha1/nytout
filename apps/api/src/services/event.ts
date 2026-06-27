import { eq, and, asc, gte, lte, gt } from "drizzle-orm";
import { events } from "@nytout/db";
import type { Database } from "@nytout/db";

export async function listEvents(
  db: Database,
  {
    cursor,
    limit,
    category,
    dateFrom,
    dateTo,
    venueId,
  }: {
    cursor?: string;
    limit: number;
    category?: string;
    dateFrom?: string;
    dateTo?: string;
    venueId?: string;
  }
) {
  const where = [eq(events.status, "upcoming")];
  if (category) where.push(eq(events.category, category as any));
  if (dateFrom) where.push(gte(events.starts_at, new Date(dateFrom)));
  if (dateTo) where.push(lte(events.starts_at, new Date(dateTo)));
  if (venueId) where.push(eq(events.venue_id, venueId));
  if (cursor) where.push(gt(events.starts_at, new Date(cursor)));

  const rows = await db
    .select()
    .from(events)
    .where(and(...where))
    .orderBy(asc(events.starts_at))
    .limit(limit + 1);

  let nextCursor: string | null = null;
  if (rows.length > limit) {
    nextCursor = rows.pop()!.starts_at.toISOString();
  }
  return { items: rows, nextCursor };
}

export async function getEventBySlug(db: Database, slug: string) {
  const [event] = await db
    .select()
    .from(events)
    .where(eq(events.slug, slug))
    .limit(1);
  return event ?? null;
}
