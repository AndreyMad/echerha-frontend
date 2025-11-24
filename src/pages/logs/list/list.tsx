import { useLogsList } from "@hooks";
import { ResourceListDataGrid } from "@components";
import { LogDto } from "@dto";
import { createLogsColumns } from "./list.helpers.tsx";
import { useResource } from "@hooks/use-resource/use-resource.ts";
import { GridColDef } from "@mui/x-data-grid";
import { withFallback } from "@helpers";
import { RESOURCE_KEYS } from "@utils";
import { useLogsFiltersStore } from "@stores";
import { LogsToolbar } from "./components/list-toolbar.tsx";
import { LogsListParams } from "@api";

export const Logs = () => {
  const { appliedFilters } = useLogsFiltersStore();
  const resource = useResource<LogDto, LogsListParams>({
    resourceName: RESOURCE_KEYS.LOG.name,
    useListQuery: params => useLogsList(params),
    params: appliedFilters,
  });

  const columns: GridColDef<LogDto>[] = [
    ...withFallback(createLogsColumns()),
  ];

  return (
    <ResourceListDataGrid
      rows={resource.items}
      columns={columns}
      loading={resource.isLoading}
      disableColumnMenu
      storageKey="logs-grid-state"
      getRowHeight={() => "auto"}
      slots={{
        toolbar: LogsToolbar,
      }}
      sx={{
        "& .MuiDataGrid-cell.json-cell": {
          padding: "8px !important",
          height: "auto !important",
          maxHeight: "600px !important",
          overflow: "auto",
          alignItems: "flex-start",
        },
        "& .MuiDataGrid-row": {
          maxHeight: "none !important",
        },
      }}
    />
  );
};


