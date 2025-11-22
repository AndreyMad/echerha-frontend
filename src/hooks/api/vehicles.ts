import { getVehicleById, getVehiclesList, createVehicle, updateVehicle, deleteVehicle, VehiclesListParams } from "@api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@utils";
import { BaseDto } from "@types";

export const useVehiclesList = (params: VehiclesListParams) => {
  return useQuery({ queryKey: [QUERY_KEYS.VEHICLES.LIST, params], queryFn: () => getVehiclesList(params) });
};

export const useGetVehicleById = (id?: string) =>
  useQuery({
    queryKey: [QUERY_KEYS.VEHICLES.ITEM],
    queryFn: () => getVehicleById(id),
    enabled: !!id,
  });

export const useVehicleCreate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.VEHICLES.CREATE],
    mutationFn: createVehicle,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.VEHICLES.LIST] });
    },
  });
};

export const useVehicleUpdate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.VEHICLES.UPDATE],
    mutationFn: ({ id, ...payload }: BaseDto & Parameters<typeof updateVehicle>[1]) => updateVehicle(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.VEHICLES.LIST] });
    },
  });
};

export const useVehicleDelete = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.VEHICLES.DELETE],
    mutationFn: deleteVehicle,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.VEHICLES.LIST] });
    },
  });
};


