import { useUserDelete, useUsersList } from "@hooks";
import { ResourceListDataGrid, SimpleModal } from "@components";
import { UserDto } from "@dto";
import { createUsersColumns } from "./list.helpers.tsx";
import { useResource } from "@hooks/use-resource/use-resource.ts";
import { useNavigate } from "react-router";
import { GridColDef } from "@mui/x-data-grid";
import { createGridActionsColumn, withFallback } from "@helpers";
import { RESOURCE_KEYS } from "@utils";
import { USER_ROLE } from "@types";
import { useAuthStore, useUsersFiltersStore } from "@stores";
import { UsersToolbar } from "./components/list-toolbar.tsx";
import { UsersListParams } from "@api";

export const Users = () => {
  const { appliedFilters } = useUsersFiltersStore();
  const navigate = useNavigate();
  const resource = useResource<UserDto, UsersListParams>({
    resourceName: RESOURCE_KEYS.USER.name,
    useListQuery: params => useUsersList(params),
    useDeleteMutation: useUserDelete,
    params: appliedFilters,
  });

  const { checkPermissions, user } = useAuthStore();

  const hasAccess = checkPermissions(USER_ROLE.ADMIN);

  const columns: GridColDef<UserDto>[] = [
    ...withFallback(createUsersColumns()),
    ...(hasAccess
      ? [
          createGridActionsColumn<UserDto>({
            resourceName: RESOURCE_KEYS.USER.api,
            navigate,
            onDeleteRequest: resource.requestDelete,
          }),
        ]
      : []),
  ];

  const items = hasAccess ? resource.items : resource.items.filter(item => item.email === user?.email);

  return (
    <>
      <ResourceListDataGrid
        rows={items}
        columns={columns}
        loading={resource.isLoading}
        disableColumnMenu
        storageKey="users-grid-state"
        slots={{
          toolbar: UsersToolbar,
        }}
      />
      <SimpleModal
        isOpen={resource.isModalOpen}
        handleClose={resource.cancelDelete}
        handleSubmit={resource.confirmDelete}
        modalTitle={`Are you sure you want to delete this ${RESOURCE_KEYS.USER.name}?`}
        modalPurpose="delete"
      />
    </>
  );
};
