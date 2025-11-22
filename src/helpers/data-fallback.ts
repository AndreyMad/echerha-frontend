import { GridColDef, GridValidRowModel } from "@mui/x-data-grid";

export const withFallback = <T extends GridValidRowModel>(
  columns: GridColDef<T>[],
  fallback: string = "–",
): GridColDef<T>[] => {
  return columns.map((col) => {
    if (col.renderCell) return col;

    return {
      ...col,
      renderCell: (params) => {
        const value = params.value;

        if (typeof value === "boolean") {
          return value ? "Yes" : "No";
        }

        if (value === null || value === undefined || value === "") {
          return fallback;
        }
        return value;
      },
    };
  });
};
