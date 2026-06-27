import { z } from "zod";
import { router, authedProcedure } from "../trpc.js";

export const userRouter = router({
  /** Get the authenticated user's profile */
  profile: authedProcedure.query(async ({ ctx }) => {
    // TODO: Fetch full user profile from db using ctx.session.userId
    return null;
  }),

  /** Update user profile fields */
  update: authedProcedure
    .input(
      z.object({
        displayName: z.string().min(2).max(50).optional(),
        bio: z.string().max(300).optional(),
        avatarUrl: z.string().url().optional(),
        phoneNumber: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Update user profile in db
      return { success: true };
    }),

  /** Get/update user preferences (notifications, dietary, vibes) */
  preferences: authedProcedure
    .input(
      z
        .object({
          dietaryPreferences: z.array(z.string()).optional(),
          favoriteVibes: z.array(z.string()).optional(),
          favoriteAreas: z.array(z.string()).optional(),
          notificationsEnabled: z.boolean().optional(),
        })
        .optional()
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Upsert user preferences
      return { success: true };
    }),
});
