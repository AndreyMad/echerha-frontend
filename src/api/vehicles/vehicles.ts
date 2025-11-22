import httpClient from "../httpClient";
import { CreateVehiclePayload, UpdateVehiclePayload, VehiclesListParams } from "./vehicle-schemas";
import { VehicleDto } from "@dto";

export const getVehiclesList = async (params: VehiclesListParams): Promise<VehicleDto[]> => {
  const { data } = await httpClient.get<VehicleDto[]>("/vehicles", { params });
  return data;
};

export const getVehicleById = async (id?: string): Promise<VehicleDto> => {
  const { data } = await httpClient.get<VehicleDto>(`/vehicles/${id}`);
  return data;
};

export const createVehicle = async (payload: CreateVehiclePayload): Promise<VehicleDto> => {
  const { data } = await httpClient.post<VehicleDto>("/vehicles", payload);
  return data;
};

export const updateVehicle = async (id: string, payload: UpdateVehiclePayload): Promise<VehicleDto> => {
  const { data } = await httpClient.patch<VehicleDto>(`/vehicles/${id}`, payload);
  return data;
};

export const deleteVehicle = async (id: string): Promise<void> => {
  await httpClient.delete(`/vehicles/${id}`);
};


