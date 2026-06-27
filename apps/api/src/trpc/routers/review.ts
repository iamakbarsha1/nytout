import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";

export const reviewRouter = router({
  /** Create a review for a venue */
  create: authedProcedure
    .input(
      z.object({
        venueId: z.string(),
        rating: z.number().min(1).max(5),
        text: z.string().min(10).max(2000),
        photos: z.array(z.string()).max(5).optional(),
        tags: z.array(z.string()).max(10).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Create review, update venue average rating
      return { reviewId: "placeholder", success: true };
    }),

  /** List reviews for a venue */
  list: publicProcedure
    .input(
      z.object({
        venueId: z.string(),
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        sort: z.enum(["recent", "helpful", "highest", "lowest"]).default("recent"),
      })
    )
    .query(async ({ input }) => {
      // TODO: Query reviews with sorting and pagination
      return { items: [], nextCursor: null };
    }),

  /** Mark a review as helpful */
  helpful: authedProcedure
    .input(z.object({ reviewId: z.string(), helpful: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      // TODO: Toggle helpful vote
      return { success: true };
    }),

  /** Venue owner responds to a review */
  respond: authedProcedure
    .input(
      z.object({
        reviewId: z.string(),
        response: z.string().min(10).max(1000),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Verify ctx.session is venue owner, add response
      return { success: true };
    }),
});
