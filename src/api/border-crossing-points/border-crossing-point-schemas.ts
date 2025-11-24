import { z } from "zod";
import { BorderCrossingPointFilters } from "@stores";

export type CreateBorderCrossingPointPayload = {
  country: string;
  eCherhaId: string;
  name: string;
  activeQueuesCount?: number;
  waitTime?: number;
  isActive?: boolean;
};

export type UpdateBorderCrossingPointPayload = Partial<CreateBorderCrossingPointPayload>;

export type BorderCrossingPointsListParams = BorderCrossingPointFilters;

const baseBorderCrossingPointSchema = z.object({
  country: z.string().min(1, "Обов'язкове поле"),
  eCherhaId: z.string().min(1, "Обов'язкове поле"),
  name: z.string().min(1, "Обов'язкове поле"),
  activeQueuesCount: z.number().optional(),
  waitTime: z.number().optional(),
  isActive: z.boolean().optional(),
});

export const createBorderCrossingPointSchema = baseBorderCrossingPointSchema;
export type CreateBorderCrossingPointFormData = z.input<typeof createBorderCrossingPointSchema>;

export const editBorderCrossingPointSchema = baseBorderCrossingPointSchema.partial();
export type EditBorderCrossingPointFormData = z.input<typeof editBorderCrossingPointSchema>;

