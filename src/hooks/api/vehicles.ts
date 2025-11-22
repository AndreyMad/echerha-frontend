import { getVehicleById, getVehiclesList, VehiclesListParams } from "@api";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@utils";

export const useVehiclesList = (params: VehiclesListParams) => {
  return useQuery({ queryKey: [QUERY_KEYS.VEHICLES.LIST, params], queryFn: () => getVehiclesList(params) });
};

export const useGetVehicleById = (id?: string) =>
  useQuery({
    queryKey: [QUERY_KEYS.VEHICLES.ITEM],
    queryFn: () => getVehicleById(id),
    enabled: !!id,
  });
