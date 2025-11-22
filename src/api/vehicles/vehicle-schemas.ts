import { z } from "zod";
import { VehicleStatus } from "@dto";
import { VehicleFilters } from "@stores";

export type CreateVehiclePayload = {
  plateNumber: string;
  positionNumber: string;
  semiTrailerNumber: string;
  timeOnInspection: string;
  eCherhaId: string;
  confirmedAt: Date | string;
  estimatedTime: Date | string;
  canceledAt: Date | string;
  status: VehicleStatus;
};

export type UpdateVehiclePayload = Partial<CreateVehiclePayload>;

export type VehiclesListParams = VehicleFilters;

const baseVehicleSchema = z.object({
  plateNumber: z.string().min(1, "Обов'язкове поле"),
  positionNumber: z.string().min(1, "Обов'язкове поле"),
  semiTrailerNumber: z.string().min(1, "Обов'язкове поле"),
  timeOnInspection: z.string().min(1, "Обов'язкове поле"),
  eCherhaId: z.string().min(1, "Обов'язкове поле"),
  confirmedAt: z.union([z.date(), z.string()]),
  estimatedTime: z.union([z.date(), z.string()]),
  canceledAt: z.union([z.date(), z.string()]),
  status: z.nativeEnum(VehicleStatus),
});

export const createVehicleSchema = baseVehicleSchema;
export type CreateVehicleFormData = z.input<typeof createVehicleSchema>;

export const editVehicleSchema = baseVehicleSchema.partial();
export type EditVehicleFormData = z.input<typeof editVehicleSchema>;


