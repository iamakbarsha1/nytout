import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";
import * as eventService from "../../services/event.js";

export const eventRouter = router({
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
    .query(async ({ input, ctx }) => {
      return eventService.listEvents(ctx.db, input);
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      return eventService.getEventBySlug(ctx.db, input.slug);
    }),

  /** Mark interest in an event — TODO: event_interests table not yet in schema */
  interested: authedProcedure
    .input(z.object({ eventId: z.string(), interested: z.boolean() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),

  /** Mark going to an event — TODO: event_attendees table not yet in schema */
  going: authedProcedure
    .input(z.object({ eventId: z.string(), going: z.boolean() }))
    .mutation(async ({ input: _input, ctx: _ctx }) => {
      return { success: true };
    }),
});
