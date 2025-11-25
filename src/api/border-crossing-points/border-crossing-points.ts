import httpClient from "../httpClient";
import { CreateBorderCrossingPointPayload, UpdateBorderCrossingPointPayload, BorderCrossingPointsListParams } from "./border-crossing-point-schemas";
import { BorderCrossingPointDto } from "@dto";

export const getBorderCrossingPointsList = async (params: BorderCrossingPointsListParams): Promise<BorderCrossingPointDto[]> => {
  const { data } = await httpClient.get<BorderCrossingPointDto[]>("/border-crossing-points", { params });
  return data;
};

export const getBorderCrossingPointById = async (id?: string): Promise<BorderCrossingPointDto> => {
  const { data } = await httpClient.get<BorderCrossingPointDto>(`/border-crossing-points/${id}`);
  return data;
};

export const createBorderCrossingPoint = async (payload: CreateBorderCrossingPointPayload): Promise<BorderCrossingPointDto> => {
  const { data } = await httpClient.post<BorderCrossingPointDto>("/border-crossing-points", payload);
  return data;
};

export const updateBorderCrossingPoint = async (id: string, payload: UpdateBorderCrossingPointPayload): Promise<BorderCrossingPointDto> => {
  const { data } = await httpClient.patch<BorderCrossingPointDto>(`/border-crossing-points/${id}`, payload);
  return data;
};

export const deleteBorderCrossingPoint = async (id: string): Promise<void> => {
  await httpClient.delete(`/border-crossing-points/${id}`);
};



