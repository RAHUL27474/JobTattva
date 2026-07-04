import { z } from "zod";

export const createApplicationSchema = z.object({
  jobTitle: z.string(),
  company: z.string(),
  status: z.enum(["APPLIED", "INTERVIEW", "OFFER", "REJECTED"]).optional(),
  appliedDate: z.string().optional()
});

export const updateApplicationSchema = z.object({
  jobTitle: z.string().optional(),
  company: z.string().optional(),
  status: z.enum(["APPLIED", "INTERVIEW", "OFFER", "REJECTED"]).optional(),
  appliedDate: z.string().optional()
});

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;