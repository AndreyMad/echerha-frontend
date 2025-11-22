import { useVehicleDelete, useVehiclesList } from "@hooks";
import { ResourceListDataGrid, SimpleModal } from "@components";
import { VehicleDto } from "@dto";
import { createVehiclesColumns } from "./list.helpers.tsx";
import { useResource } from "@hooks/use-resource/use-resource.ts";
import { useNavigate } from "react-router";
import { GridColDef } from "@mui/x-data-grid";
import { createGridActionsColumn, withFallback } from "@helpers";
import { RESOURCE_KEYS } from "@utils";
import { USER_ROLE } from "@types";
import { useAuthStore, useVehiclesFiltersStore } from "@stores";
import { VehiclesToolbar } from "./components/list-toolbar.tsx";
import { VehiclesListParams } from "@api";

export const Vehicles = () => {
  const { appliedFilters } = useVehiclesFiltersStore();
  const navigate = useNavigate();
  const resource = useResource<VehicleDto, VehiclesListParams>({
    resourceName: RESOURCE_KEYS.VEHICLE.name,
    useListQuery: params => useVehiclesList(params),
    useDeleteMutation: useVehicleDelete,
    params: appliedFilters,
  });

  const { checkPermissions } = useAuthStore();

  const hasAccess = checkPermissions(USER_ROLE.ADMIN);

  const columns: GridColDef<VehicleDto>[] = [
    ...withFallback(createVehiclesColumns()),
    ...(hasAccess
      ? [
          createGridActionsColumn<VehicleDto>({
            resourceName: RESOURCE_KEYS.VEHICLE.api,
            navigate,
            onDeleteRequest: resource.requestDelete,
          }),
        ]
      : []),
  ];

  return (
    <>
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
      <SimpleModal
        isOpen={resource.isModalOpen}
        handleClose={resource.cancelDelete}
        handleSubmit={resource.confirmDelete}
        modalTitle={`Ви впевнені, що хочете видалити цей ${RESOURCE_KEYS.VEHICLE.name}?`}
        modalPurpose="delete"
      />
    </>
  );
};


