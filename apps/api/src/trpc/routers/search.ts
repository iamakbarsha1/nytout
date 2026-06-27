import { z } from "zod";
import { router, publicProcedure } from "../trpc.js";
import * as searchService from "../../services/search.js";

export const searchRouter = router({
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
    .query(async ({ input, ctx }) => {
      return searchService.globalSearch(ctx.db, input);
    }),

  suggestions: publicProcedure
    .input(
      z.object({
        query: z.string().min(1).max(100),
        limit: z.number().min(1).max(10).default(5),
      })
    )
    .query(async ({ input, ctx }) => {
      return searchService.getSuggestions(ctx.db, input);
    }),
});
