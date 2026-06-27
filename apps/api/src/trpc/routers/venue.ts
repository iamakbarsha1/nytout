import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";

export const venueRouter = router({
  /** List venues with pagination and filters */
  list: publicProcedure
    .input(
      z.object({
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        category: z.string().optional(),
        area: z.string().optional(),
        openNow: z.boolean().optional(),
      })
    )
    .query(async ({ input }) => {
      // TODO: Query venues from db with filters and cursor-based pagination
      return { items: [], nextCursor: null };
    }),

  /** Get a single venue by its URL slug */
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      // TODO: Fetch venue by slug with full details (hours, reviews, photos)
      return null;
    }),

  /** Find venues near a lat/lng coordinate */
  nearby: publicProcedure
    .input(
      z.object({
        lat: z.number(),
        lng: z.number(),
        radiusKm: z.number().min(0.5).max(25).default(5),
        limit: z.number().min(1).max(50).default(20),
      })
    )
    .query(async ({ input }) => {
      // TODO: Geospatial query for nearby venues
      return { items: [] };
    }),

  /** Full-text search across venues */
  search: publicProcedure
    .input(
      z.object({
        query: z.string().min(1),
        limit: z.number().min(1).max(50).default(20),
      })
    )
    .query(async ({ input }) => {
      // TODO: Full-text search with pg_trgm or Supabase search
      return { items: [] };
    }),

  /** Bookmark/unbookmark a venue */
  bookmark: authedProcedure
    .input(z.object({ venueId: z.string(), bookmarked: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      // TODO: Toggle bookmark in user_bookmarks table
      return { success: true };
    }),

  /** Get trending venues (based on recent checkins, reviews, bookmarks) */
  trending: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(20).default(10),
        area: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      // TODO: Aggregate trending score from recent activity
      return { items: [] };
    }),
});
