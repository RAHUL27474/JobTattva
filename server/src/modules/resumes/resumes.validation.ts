import { z } from "zod";

export const resumeUploadSchema = z.object({
  filename: z.string(),
  content: z.string()
});

export type ResumeUploadInput = z.infer<typeof resumeUploadSchema>;