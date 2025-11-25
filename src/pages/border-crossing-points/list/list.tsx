import { useBorderCrossingPointsList, useBorderCrossingPointDelete } from "@hooks";
import { ResourceListDataGrid, SimpleModal } from "@components";
import { BorderCrossingPointDto } from "@dto";
import { createBorderCrossingPointsColumns } from "./list.helpers.tsx";
import { useResource } from "@hooks/use-resource/use-resource.ts";
import { useNavigate } from "react-router";
import { GridColDef } from "@mui/x-data-grid";
import { createGridActionsColumn, withFallback } from "@helpers";
import { RESOURCE_KEYS } from "@utils";
import { USER_ROLE } from "@types";
import { useAuthStore, useBorderCrossingPointsFiltersStore } from "@stores";
import { BorderCrossingPointsToolbar } from "./components/list-toolbar.tsx";
import { BorderCrossingPointsListParams } from "@api";

export const BorderCrossingPoints = () => {
  const { appliedFilters } = useBorderCrossingPointsFiltersStore();
  const navigate = useNavigate();
  const resource = useResource<BorderCrossingPointDto, BorderCrossingPointsListParams>({
    resourceName: RESOURCE_KEYS.BORDER_CROSSING_POINT.name,
    useListQuery: params => useBorderCrossingPointsList(params),
    useDeleteMutation: useBorderCrossingPointDelete,
    params: appliedFilters,
  });

  const { checkPermissions } = useAuthStore();

  const hasAccess = checkPermissions(USER_ROLE.ADMIN);

  const columns: GridColDef<BorderCrossingPointDto>[] = [
    ...withFallback(createBorderCrossingPointsColumns()),
    ...(hasAccess
      ? [
          createGridActionsColumn<BorderCrossingPointDto>({
            resourceName: RESOURCE_KEYS.BORDER_CROSSING_POINT.api,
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
        storageKey="border-crossing-points-grid-state"
        slots={{
          toolbar: BorderCrossingPointsToolbar,
        }}
      />
      <SimpleModal
        isOpen={resource.isModalOpen}
        handleClose={resource.cancelDelete}
        handleSubmit={resource.confirmDelete}
        modalTitle={`Ви впевнені, що хочете видалити цей ${RESOURCE_KEYS.BORDER_CROSSING_POINT.name}?`}
        modalPurpose="delete"
      />
    </>
  );
};



