import { useVehiclesList } from "@hooks";
import { ResourceListDataGrid } from "@components";
import { VehicleDto } from "@dto";
import { createVehiclesColumns } from "./list.helpers.tsx";
import { useResource } from "@hooks/use-resource/use-resource.ts";
import { GridColDef } from "@mui/x-data-grid";
import { withFallback } from "@helpers";
import { RESOURCE_KEYS } from "@utils";
import { useVehiclesFiltersStore } from "@stores";
import { VehiclesToolbar } from "./components/list-toolbar.tsx";
import { VehiclesListParams } from "@api";

export const Vehicles = () => {
  const { appliedFilters } = useVehiclesFiltersStore();
  const resource = useResource<VehicleDto, VehiclesListParams>({
    resourceName: RESOURCE_KEYS.VEHICLE.name,
    useListQuery: params => useVehiclesList(params),
    params: appliedFilters,
  });

  const columns: GridColDef<VehicleDto>[] = [
    ...withFallback(createVehiclesColumns()),
  ];

  return (
    <ResourceListDataGrid
      rows={resource.items}
      columns={columns}
      loading={resource.isLoading}
      disableColumnMenu
      storageKey="vehicles-grid-state"
      slots={{
        toolbar: VehiclesToolbar,
      }}
    />
  );
};


