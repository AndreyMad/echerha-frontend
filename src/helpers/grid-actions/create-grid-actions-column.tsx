import { Button, Box, Stack } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import { ActionsColumnParams } from "./grid-actions.types.ts";
import { DeleteButton } from "@components";
import { BaseDto } from "@types";

export const createGridActionsColumn = <T extends BaseDto>({
  resourceName,
  navigate,
  onDeleteRequest,
}: ActionsColumnParams): GridColDef<T> => ({
  field: "actions",
  headerName: "Actions",
  width: 200,
  align: "center",
  headerAlign: "center",
  sortable: false,
  filterable: false,
  hideable: false,
  renderCell: params => (
    <Box sx={{ display: "flex", alignItems: "center", height: 1, width: 1, justifyContent: "center" }}>
      <Stack direction="row" spacing={1}>
        <Button
          size="small"
          variant="outlined"
          onClick={() => navigate(`/${resourceName}/${params.row.id}/edit`)}
        >
          Edit
        </Button>
        <DeleteButton
          size="small"
          variant="outlined"
          onClick={() => onDeleteRequest(params.row.id)}
        >
          Delete
        </DeleteButton>
      </Stack>
    </Box>
  ),
});
