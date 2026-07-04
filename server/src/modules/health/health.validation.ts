import { z } from "zod";

export const healthCheckSchema = z.object({});
export type HealthCheckInput = z.infer<typeof healthCheckSchema>;