import { z } from "zod";
import { router, publicProcedure } from "../trpc.js";

export const searchRouter = router({
  /** Global search across venues, events, and rides */
  global: publicProcedure
    .input(
      z.object({
        query: z.string().min(1).max(100),
        types: z
          .array(z.enum(["venue", "event", "ride"]))
          .default(["venue", "event", "ride"]),
        limit: z.number().min(1).max(30).default(10),
      })
    )
    .query(async ({ input }) => {
      // TODO: Federated search across venues, events, rides tables
      return {
        venues: [],
        events: [],
        rides: [],
      };
    }),

  /** Auto-complete suggestions as user types */
  suggestions: publicProcedure
    .input(
      z.object({
        query: z.string().min(1).max(100),
        limit: z.number().min(1).max(10).default(5),
      })
    )
    .query(async ({ input }) => {
      // TODO: Fast prefix search for autocomplete
      return { items: [] };
    }),
});
