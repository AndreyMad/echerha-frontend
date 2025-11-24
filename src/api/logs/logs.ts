import httpClient from "../httpClient";
import { LogsListParams } from "./log-schemas";
import { LogDto } from "@dto";

export const getLogsList = async (params: LogsListParams): Promise<LogDto[]> => {
  const { data } = await httpClient.get<LogDto[]>("/logs", { params });

  return data;
};


