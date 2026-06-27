import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";

export const eventRouter = router({
  /** List events with pagination and filters */
  list: publicProcedure
    .input(
      z.object({
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        category: z.string().optional(),
        dateFrom: z.string().optional(),
        dateTo: z.string().optional(),
        venueId: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      // TODO: Query events with filters and cursor-based pagination
      return { items: [], nextCursor: null };
    }),

  /** Get a single event by slug */
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      // TODO: Fetch event with full details (venue, lineup, pricing)
      return null;
    }),

  /** Mark interest in an event */
  interested: authedProcedure
    .input(z.object({ eventId: z.string(), interested: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      // TODO: Toggle interested status in event_interests table
      return { success: true };
    }),

  /** Mark going to an event */
  going: authedProcedure
    .input(z.object({ eventId: z.string(), going: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      // TODO: Toggle going status in event_attendees table
      return { success: true };
    }),
});
