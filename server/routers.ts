import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createFile, getUserFiles, deleteFile } from "./db";
import { storagePut } from "./storage";
import { nanoid } from "nanoid";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  files: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserFiles(ctx.user.id);
    }),
    upload: protectedProcedure
      .input(z.object({
        fileName: z.string().min(1),
        fileType: z.enum(["resume", "certificate", "project", "other"]),
        fileData: z.instanceof(Uint8Array),
        mimeType: z.string(),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        try {
          // Generate unique file key with random suffix
          const fileKey = `${ctx.user.id}-files/${input.fileName}-${nanoid()}`;
          
          // Upload to S3
          const { url } = await storagePut(fileKey, input.fileData, input.mimeType);
          
          // Save metadata to database
          const file = await createFile({
            userId: ctx.user.id,
            fileName: input.fileName,
            fileKey,
            fileUrl: url,
            mimeType: input.mimeType,
            fileSize: input.fileData.length,
            fileType: input.fileType,
            description: input.description,
          });
          
          return file;
        } catch (error) {
          console.error("File upload error:", error);
          throw error;
        }
      }),
    delete: protectedProcedure
      .input(z.object({ fileId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const success = await deleteFile(input.fileId, ctx.user.id);
        return { success };
      }),
  }),
});

export type AppRouter = typeof appRouter;
