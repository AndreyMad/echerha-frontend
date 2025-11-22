import { z } from "zod";
import { VehicleFilters } from "@stores";
import { VehicleStatus } from "@dto";

export type VehicleFiltersForm = VehicleFilters;

export const vehicleFiltersSchema = z.object({
  plateNumber: z.string().optional(),
  positionNumber: z.string().optional(),
  eCherhaId: z.string().optional(),
  status: z.nativeEnum(VehicleStatus).optional(),
});


