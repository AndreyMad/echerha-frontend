import { GridInitialStateCommunity } from "@mui/x-data-grid/models/gridStateCommunity";
import { GridApiCommunity } from "@mui/x-data-grid/models/api/gridApiCommunity";

export const loadGridState = (storageKey?: string, defaultPagination = { page: 0, pageSize: 10 }): GridInitialStateCommunity => {
  if (!storageKey) return { pagination: { paginationModel: defaultPagination } };

  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return { pagination: { paginationModel: defaultPagination } };

    const parsed = JSON.parse(saved);
    return {
      columns: parsed.columns,
      sorting: parsed.sorting,
      pagination: {
        paginationModel: parsed.pagination?.paginationModel || defaultPagination,
      },
    };
  } catch (e) {
    console.warn("Failed to load grid state:", e);
    return { pagination: { paginationModel: defaultPagination } };
  }
};

export const saveGridState = (
  apiRef?: React.MutableRefObject<GridApiCommunity>,
  storageKey?: string,
  paginationModel?: { page: number; pageSize: number },
) => {
  if (!storageKey) return;

  try {
    let columns: GridInitialStateCommunity["columns"] | undefined;
    let sorting: GridInitialStateCommunity["sorting"] | undefined;

    if (apiRef) {
      const state = apiRef.current.exportState();
      columns = state.columns ? { columnVisibilityModel: state.columns.columnVisibilityModel } : undefined;
      sorting = state.sorting ?? undefined;
    }

    const saved = localStorage.getItem(storageKey);
    const parsed = saved ? JSON.parse(saved) : {};

    if (columns) parsed.columns = columns;
    if (sorting) parsed.sorting = sorting;
    if (paginationModel) parsed.pagination = { paginationModel };

    localStorage.setItem(storageKey, JSON.stringify(parsed));
  } catch (e) {
    console.warn("Failed to save grid state:", e);
  }
};
