import { getBorderCrossingPointById, getBorderCrossingPointsList, createBorderCrossingPoint, updateBorderCrossingPoint, deleteBorderCrossingPoint, BorderCrossingPointsListParams } from "@api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@utils";
import { BaseDto } from "@types";

export const useBorderCrossingPointsList = (params: BorderCrossingPointsListParams) => {
  return useQuery({ queryKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.LIST, params], queryFn: () => getBorderCrossingPointsList(params) });
};

export const useGetBorderCrossingPointById = (id?: string) =>
  useQuery({
    queryKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.ITEM],
    queryFn: () => getBorderCrossingPointById(id),
    enabled: !!id,
  });

export const useBorderCrossingPointCreate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.CREATE],
    mutationFn: createBorderCrossingPoint,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.LIST] });
    },
  });
};

export const useBorderCrossingPointUpdate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.UPDATE],
    mutationFn: ({ id, ...payload }: BaseDto & Parameters<typeof updateBorderCrossingPoint>[1]) => updateBorderCrossingPoint(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.LIST] });
    },
  });
};

export const useBorderCrossingPointDelete = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.DELETE],
    mutationFn: deleteBorderCrossingPoint,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.BORDER_CROSSING_POINTS.LIST] });
    },
  });
};



