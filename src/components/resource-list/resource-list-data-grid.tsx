import { DataGrid, useGridApiRef } from "@mui/x-data-grid";
import { useCallback, useMemo } from "react";
import { ResourceListDataGridProps } from "./resource-list-data-grid.types.";
import { GridInitialStateCommunity } from "@mui/x-data-grid/models/gridStateCommunity";

export const ResourceListDataGrid = ({
  sx,
  storageKey,
  paginationMode = "client",
  rowCount,
  onPaginationModelChange: externalOnPaginationModelChange,
  ...rest
}: ResourceListDataGridProps) => {
  const apiRef = useGridApiRef();

  const initialState = useMemo<GridInitialStateCommunity>(() => {
    const defaultState: GridInitialStateCommunity = {
      pagination: { paginationModel: { pageSize: 10, page: 0 } },
    };
    // Temporary
    // For server pagination, don't restore pagination state from localStorage
    if (paginationMode === "server") {
      return defaultState;
    }

    if (!storageKey) return defaultState;

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsedState = JSON.parse(saved);
        return {
          ...defaultState,
          ...parsedState,
          pagination: parsedState.pagination || defaultState.pagination,
        };
      }
    } catch (e) {
      console.warn("Failed to load grid state from localStorage:", e);
    }

    return defaultState;
  }, [storageKey, paginationMode]);

  const saveState = useCallback(() => {
    if (!storageKey || paginationMode === "server") return;
    try {
      const state = apiRef.current.exportState();
      const { preferencePanel, columns, ...stateToSave } = state;
      const cleanState = {
        ...stateToSave,
        columns: columns ? { columnVisibilityModel: columns.columnVisibilityModel } : undefined,
      };
      localStorage.setItem(storageKey, JSON.stringify(cleanState));
    } catch (e) {
      console.warn("Failed to save grid state:", e);
    }
  }, [apiRef, storageKey, paginationMode]);

  const handlePaginationModelChange = useCallback((model: { page: number; pageSize: number }) => {
    externalOnPaginationModelChange?.(model);
  }, [externalOnPaginationModelChange]);

  return (
    <DataGrid
      autoHeight
      {...rest}
      apiRef={apiRef}
      disableRowSelectionOnClick
      hideFooterSelectedRowCount
      initialState={initialState}
      pageSizeOptions={[10, 25, 50]}
      paginationMode={paginationMode}
      rowCount={rowCount}
      onColumnVisibilityModelChange={saveState}
      onColumnOrderChange={saveState}
      onSortModelChange={saveState}
      onPaginationModelChange={handlePaginationModelChange}
      sx={{ ...sx }}
    />
  );
};
