import { z } from "zod";
import { router, authedProcedure, middleware } from "../trpc.js";
import { TRPCError } from "@trpc/server";

/**
 * Admin middleware — ensures the user has admin or venue_owner role.
 * TODO: Refine role checks per procedure (some are venue_owner only, some are admin only).
 */
const isAdmin = middleware(async ({ ctx, next }) => {
  if (!ctx.session || !["admin", "venue_owner"].includes(ctx.session.role)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Insufficient permissions",
    });
  }

  return next({ ctx });
});

const adminProcedure = authedProcedure.use(isAdmin);

export const adminRouter = router({
  /** List all venues (admin view with stats) */
  venues: adminProcedure
    .input(
      z.object({
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        status: z.enum(["active", "pending", "inactive"]).optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      // TODO: Query venues with admin-level details (revenue, analytics)
      return { items: [], nextCursor: null };
    }),

  /** Get stats for a specific venue */
  venueStats: adminProcedure
    .input(
      z.object({
        venueId: z.string(),
        period: z.enum(["7d", "30d", "90d", "1y"]).default("30d"),
      })
    )
    .query(async ({ input, ctx }) => {
      // TODO: Aggregate venue analytics (views, bookmarks, checkins, revenue)
      return {
        views: 0,
        bookmarks: 0,
        checkins: 0,
        reviews: 0,
        avgRating: 0,
        revenue: 0,
      };
    }),

  /** List bookings for admin view */
  bookings: adminProcedure
    .input(
      z.object({
        venueId: z.string().optional(),
        eventId: z.string().optional(),
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
      })
    )
    .query(async ({ input, ctx }) => {
      // TODO: Query bookings with user and event details
      return { items: [], nextCursor: null };
    }),

  /** Update venue details (owner or admin) */
  updateVenue: adminProcedure
    .input(
      z.object({
        venueId: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
        category: z.string().optional(),
        address: z.string().optional(),
        openingHours: z.record(z.string(), z.string()).optional(),
        status: z.enum(["active", "pending", "inactive"]).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Update venue record, verify ownership
      return { success: true };
    }),

  /** Respond to a review as venue owner */
  respondReview: adminProcedure
    .input(
      z.object({
        reviewId: z.string(),
        response: z.string().min(10).max(1000),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Add owner response to review, verify venue ownership
      return { success: true };
    }),
});
