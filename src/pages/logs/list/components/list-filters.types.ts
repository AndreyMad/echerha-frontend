import { z } from "zod";

export const logsFiltersSchema = z.object({
  url: z.string().optional(),
  method: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

export type LogsFiltersForm = z.infer<typeof logsFiltersSchema>;


