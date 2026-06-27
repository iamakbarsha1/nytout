import { z } from "zod";
import { router, authedProcedure } from "../trpc.js";

export const notificationRouter = router({
  /** List user's notifications */
  list: authedProcedure
    .input(
      z.object({
        cursor: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        unreadOnly: z.boolean().default(false),
      })
    )
    .query(async ({ input, ctx }) => {
      // TODO: Query notifications for authenticated user
      return { items: [], nextCursor: null, unreadCount: 0 };
    }),

  /** Mark one or more notifications as read */
  markRead: authedProcedure
    .input(
      z.object({
        notificationIds: z.array(z.string()).min(1),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Batch update notifications as read
      return { success: true };
    }),

  /** Get/update notification preferences */
  preferences: authedProcedure
    .input(
      z
        .object({
          pushEnabled: z.boolean().optional(),
          emailEnabled: z.boolean().optional(),
          newEvents: z.boolean().optional(),
          bookingUpdates: z.boolean().optional(),
          reviewReplies: z.boolean().optional(),
          rideUpdates: z.boolean().optional(),
        })
        .optional()
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Upsert notification preferences
      return { success: true };
    }),

  /** Register a push notification subscription */
  registerPush: authedProcedure
    .input(
      z.object({
        endpoint: z.string().url(),
        keys: z.object({
          p256dh: z.string(),
          auth: z.string(),
        }),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Store web push subscription for the user
      return { success: true };
    }),
});
