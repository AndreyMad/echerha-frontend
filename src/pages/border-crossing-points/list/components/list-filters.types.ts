import { z } from "zod";
import { BorderCrossingPointFilters } from "@stores";

export type BorderCrossingPointFiltersForm = BorderCrossingPointFilters;

export const borderCrossingPointFiltersSchema = z.object({
  name: z.string().optional(),
  country: z.string().optional(),
  eCherhaId: z.string().optional(),
});



