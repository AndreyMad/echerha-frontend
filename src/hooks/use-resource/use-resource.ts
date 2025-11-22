import { useState, useEffect } from "react";
import { useSnackbar } from "notistack";
import { extractErrorMessage } from "@utils";

import { BaseDto } from "@types";
import { UseResourceProps } from "./use-resource.types";

export const useResource = <T extends BaseDto, Params = undefined>({
  useListQuery,
  useDeleteMutation,
  resourceName,
  params,
}: UseResourceProps<T, Params> & { params?: Params }) => {
  const { enqueueSnackbar } = useSnackbar();

  const queryParams = params ?? (undefined as Params);

  const { data: items = [], isLoading, error } = useListQuery(queryParams);

  const deleteMutation = useDeleteMutation?.();
  const deleteItem = deleteMutation?.mutateAsync;

  const [itemToDeleteId, setItemToDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (error) {
      enqueueSnackbar(extractErrorMessage(error) || "Unknown error", { variant: "error" });
    }
  }, [error, enqueueSnackbar]);

  const requestDelete = (id: string) => setItemToDeleteId(id);
  const cancelDelete = () => setItemToDeleteId(null);

  const confirmDelete = async () => {
    if (!itemToDeleteId || !deleteItem) return;
    try {
      await deleteItem(String(itemToDeleteId));
      const capitalizedResourceName = resourceName.charAt(0).toUpperCase() + resourceName.slice(1);
      enqueueSnackbar(`${capitalizedResourceName} deleted`, { variant: "success" });
    } catch (e) {
      enqueueSnackbar(extractErrorMessage(e), { variant: "error" });
    } finally {
      setItemToDeleteId(null);
    }
  };

  return {
    items,
    isLoading,
    isModalOpen: itemToDeleteId !== null,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
};
