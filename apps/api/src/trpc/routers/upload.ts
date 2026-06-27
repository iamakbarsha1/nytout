import { z } from "zod";
import { router, authedProcedure } from "../trpc.js";

export const uploadRouter = router({
  /** Generate a presigned URL for file upload (Supabase Storage) */
  presignedUrl: authedProcedure
    .input(
      z.object({
        fileName: z.string(),
        fileType: z.string(),
        bucket: z.enum(["avatars", "venue-photos", "review-photos", "event-covers"]),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Generate presigned upload URL via Supabase Storage
      return {
        uploadUrl: "placeholder",
        publicUrl: "placeholder",
        key: "placeholder",
      };
    }),

  /** Confirm upload completion and associate with entity */
  confirm: authedProcedure
    .input(
      z.object({
        key: z.string(),
        entityType: z.enum(["avatar", "venue", "review", "event"]),
        entityId: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // TODO: Verify file exists in storage, link to entity in db
      return { success: true, publicUrl: "placeholder" };
    }),
});
