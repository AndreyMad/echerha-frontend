import { Button } from "@mui/material";
import { GridToolbarColumnsButton, GridToolbarContainer, GridToolbarExport } from "@mui/x-data-grid";
import { useNavigate } from "react-router";
import { ResourceListToolbarProps } from "@components/resource-list";
import AddIcon from "@mui/icons-material/Add";
import { useAuthStore } from "@stores";
import { USER_ROLE } from "@types";

export const ResourceListToolbar = ({
  resourceName,
  resourceApi,
  toolbarActions,
  hideCreateButton,
}: ResourceListToolbarProps) => {
  const navigate = useNavigate();
  const { checkPermissions } = useAuthStore();
  const hasAccess = checkPermissions(USER_ROLE.ADMIN);

  return (
    <GridToolbarContainer sx={{ margin: "0 0 20px 0" }}>
      {hasAccess && !hideCreateButton && (
        <Button
          startIcon={<AddIcon/>}
          variant="outlined"
          size="small"
          onClick={() => navigate(`/${resourceApi}/create`)}
          sx={{ mr: 1 }}
        >
          Create {resourceName}
        </Button>
      )}
      {hasAccess && (
        <>
          <GridToolbarExport slotProps={{ button: { variant: "outlined", size: "small" } }}/>
          <GridToolbarColumnsButton slotProps={{ button: { variant: "outlined", size: "small" } }} />
        </>
      )}

      {toolbarActions}
    </GridToolbarContainer>
  );
};
