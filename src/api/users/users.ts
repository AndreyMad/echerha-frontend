import httpClient from "../httpClient";
import { CreateUserPayload, UpdateUserPayload, UsersListParams } from "./user-schemas";
import { UserDto } from "@dto";

export const getUsersList = async (params: UsersListParams): Promise<UserDto[]> => {
  const { data } = await httpClient.get<UserDto[]>("/users", { params });
  return data;
};

export const getUserById = async (id?: string): Promise<UserDto> => {
  const { data } = await httpClient.get<UserDto>(`/users/${id}`);
  return data;
};

export const createUser = async (payload: CreateUserPayload): Promise<UserDto> => {
  const { data } = await httpClient.post<UserDto>("/users", payload);
  return data;
};

export const updateUser = async (id: string, payload: UpdateUserPayload): Promise<UserDto> => {
  const { data } = await httpClient.patch<UserDto>(`/users/${id}`, payload);
  return data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await httpClient.delete(`/users/${id}`);
};
