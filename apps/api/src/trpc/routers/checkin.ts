import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";

export const checkinRouter = router({
  /** Check in to a venue */
  create: authedProcedure
    .input(
      z.object({
        venueId: z.string(),
        lat: z.number().optional(),
        lng: z.number().optional(),
        mood: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Create checkin, optionally verify proximity via lat/lng
      // TODO: Update venue live crowd count
      return { checkinId: "placeholder", success: true };
    }),

  /** Get recent checkins at a venue */
  recent: publicProcedure
    .input(
      z.object({
        venueId: z.string(),
        limit: z.number().min(1).max(50).default(20),
      })
    )
    .query(async ({ input }) => {
      // TODO: Query recent checkins with user avatars
      return { items: [], liveCount: 0 };
    }),
});
