import { useState, useCallback } from "react";
import { useSnackbar } from "notistack";
import { extractErrorMessage } from "@utils";
import { BaseDto } from "@types";
import { UseResourcePaginatedProps } from "./use-resource.types";
import { loadGridState, saveGridState } from "@components/paginated-data-grid/paginated-data-grid.helpers";

export const useResourcePaginated = <T extends BaseDto, Params = undefined>({
  useListQueryPaginated,
  useDeleteMutation,
  resourceName,
  storageKey,
  params,
}: UseResourcePaginatedProps<T, Params> & { params?: Params }) => {
  const { enqueueSnackbar } = useSnackbar();

  const initialState = storageKey ? loadGridState(storageKey, { page: 0, pageSize: 10 }) : { pagination: { paginationModel: { page: 0, pageSize: 10 } } };

  const [paginationModel, setPaginationModel] = useState({
    page: initialState.pagination?.paginationModel?.page ?? 0,
    pageSize: initialState.pagination?.paginationModel?.pageSize ?? 10,
  });

  const handlePaginationModelChange = useCallback(
    (model: { page: number; pageSize: number }) => {
      setPaginationModel(model);
      if (storageKey) saveGridState(undefined, storageKey, model);
    },
    [storageKey],
  );

  const queryParams = params ?? (undefined as Params);

  const { data: paginatedData, isLoading } = useListQueryPaginated({
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    ...queryParams,
  });

  const { mutateAsync: deleteItem } = useDeleteMutation();
  const [itemToDeleteId, setItemToDeleteId] = useState<string | null>(null);

  const requestDelete = useCallback((id: string) => setItemToDeleteId(id), []);
  const cancelDelete = useCallback(() => setItemToDeleteId(null), []);

  const confirmDelete = useCallback(async () => {
    if (!itemToDeleteId) return;
    try {
      await deleteItem(itemToDeleteId);
      enqueueSnackbar(`${resourceName.charAt(0).toUpperCase() + resourceName.slice(1)} deleted`, { variant: "success" });
    } catch (e) {
      enqueueSnackbar(extractErrorMessage(e), { variant: "error" });
    } finally {
      setItemToDeleteId(null);
    }
  }, [itemToDeleteId, deleteItem, enqueueSnackbar, resourceName]);

  return {
    items: paginatedData?.data || [],
    meta: paginatedData?.meta,
    isLoading,
    isModalOpen: !!itemToDeleteId,
    paginationModel,
    rowCount: paginatedData?.meta?.total || 0,
    handlePaginationModelChange,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
};
