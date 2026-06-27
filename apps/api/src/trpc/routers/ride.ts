import { z } from "zod";
import { router, publicProcedure, authedProcedure } from "../trpc.js";

export const rideRouter = router({
  /** List all night ride routes */
  routes: publicProcedure
    .input(
      z.object({
        difficulty: z.enum(["easy", "moderate", "challenging"]).optional(),
        vehicleType: z.enum(["car", "bike", "both"]).optional(),
      })
    )
    .query(async ({ input }) => {
      // TODO: Query night routes with optional filters
      return { items: [] };
    }),

  /** Get a single route with full details */
  getRoute: publicProcedure
    .input(z.object({ routeId: z.string() }))
    .query(async ({ input }) => {
      // TODO: Fetch route with waypoints, pit stops, photos
      return null;
    }),

  /** List upcoming ride events */
  events: publicProcedure
    .input(
      z.object({
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        routeId: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      // TODO: Query ride events with pagination
      return { items: [], nextCursor: null };
    }),

  /** Create a new ride event */
  createEvent: authedProcedure
    .input(
      z.object({
        routeId: z.string(),
        title: z.string().min(3).max(100),
        description: z.string().max(1000).optional(),
        startTime: z.string(),
        maxRiders: z.number().min(2).max(50).default(10),
        vehicleType: z.enum(["car", "bike", "both"]),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Create ride event, creator becomes first RSVP
      return { eventId: "placeholder", success: true };
    }),

  /** RSVP to a ride event */
  rsvp: authedProcedure
    .input(z.object({ eventId: z.string(), attending: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      // TODO: Toggle RSVP, check maxRiders capacity
      return { success: true };
    }),
});
