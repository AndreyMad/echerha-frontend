import { z } from "zod";
import { UserFilters } from "@stores";
import { USER_ROLE } from "@types";

export type CreateUserPayload = {
  fullName: string;
  email: string;
  password: string;
  roles: USER_ROLE[];
};

export type UpdateUserPayload = Partial<CreateUserPayload>;

export type UsersListParams = UserFilters;

const baseUserSchema = z.object({
  fullName: z.string().min(2, "Min 2 symbols"),
  email: z.string().email("Wrong email"),
  roles: z.array(z.nativeEnum(USER_ROLE)).default([]),
});

export const createUserSchema = baseUserSchema.extend({
  password: z.string().min(6, "Min 6 symbols"),
});
export type CreateUserFormData = z.input<typeof createUserSchema>;

export const editUserSchema = baseUserSchema;
export type EditUserFormData = z.input<typeof editUserSchema>;
