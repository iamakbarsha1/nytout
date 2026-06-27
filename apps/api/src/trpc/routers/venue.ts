import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";
import * as venueService from "../../services/venue.js";

export const venueRouter = router({
  list: publicProcedure
    .input(
      z.object({
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        category: z.string().optional(),
        area: z.string().optional(),
        openNow: z.boolean().optional(), // TODO: implement open-now filter via operating_hours JSONB
      })
    )
    .query(async ({ input, ctx }) => {
      return venueService.listVenues(ctx.db, input);
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      return venueService.getVenueBySlug(ctx.db, input.slug);
    }),

  nearby: publicProcedure
    .input(
      z.object({
        lat: z.number(),
        lng: z.number(),
        radiusKm: z.number().min(0.5).max(25).default(5),
        limit: z.number().min(1).max(50).default(20),
      })
    )
    .query(async ({ input, ctx }) => {
      return venueService.getNearbyVenues(ctx.db, input);
    }),

  search: publicProcedure
    .input(
      z.object({
        query: z.string().min(1),
        limit: z.number().min(1).max(50).default(20),
      })
    )
    .query(async ({ input, ctx }) => {
      return venueService.searchVenues(ctx.db, input);
    }),

  bookmark: authedProcedure
    .input(z.object({ venueId: z.string(), bookmarked: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      return venueService.toggleBookmark(ctx.db, {
        venueId: input.venueId,
        userId: ctx.session.userId,
        bookmarked: input.bookmarked,
      });
    }),

  trending: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(20).default(10),
        area: z.string().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      return venueService.getTrendingVenues(ctx.db, input);
    }),
});
