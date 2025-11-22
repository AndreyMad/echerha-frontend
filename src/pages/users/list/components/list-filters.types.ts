import { z } from "zod";

export const userFiltersSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().optional(),
});

export type UserFiltersForm = z.infer<typeof userFiltersSchema>;
