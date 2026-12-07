import { z } from "zod";

export const weatherQuerySchema = z.object({
    location: z
    .string()
    .trim()
    .min(1, "Location is required")
    .max(100, "Location must not be exceed 100 characters")
});