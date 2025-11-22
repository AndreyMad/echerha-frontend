import { DataGridProps } from "@mui/x-data-grid";

export type ResourceListDataGridProps = Omit<DataGridProps, "apiRef"> & {
  storageKey?: string;
  paginationMode?: "client" | "server";
  rowCount?: number;
  onPaginationModelChange?: (model: { page: number; pageSize: number }) => void;
};
