import { DataGridProps } from "@mui/x-data-grid";

export type PaginatedDataGridProps = DataGridProps & {
  storageKey?: string;
};
