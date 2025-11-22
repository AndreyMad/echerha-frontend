import { DataGrid, useGridApiRef } from "@mui/x-data-grid";
import { useCallback, useMemo } from "react";
import { PaginatedDataGridProps } from "./paginated-data-grid.types";
import { loadGridState, saveGridState } from "./paginated-data-grid.helpers";

export const PaginatedDataGrid = ({
  sx,
  storageKey,
  paginationMode = "client",
  rowCount,
  paginationModel,
  onPaginationModelChange,
  ...rest
}: PaginatedDataGridProps) => {
  const apiRef = useGridApiRef();

  const initialState = useMemo(() => loadGridState(storageKey), [storageKey]);

  const saveState = useCallback(() => saveGridState(apiRef, storageKey), [apiRef, storageKey]);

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
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      onColumnVisibilityModelChange={saveState}
      onColumnOrderChange={saveState}
      onColumnWidthChange={saveState}
      onSortModelChange={saveState}
      sx={{ ...sx }}
    />
  );
};
