import { Chip, Stack, Box } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import { UserDto } from "@dto";

export const createUsersColumns = (
): GridColDef<UserDto>[] => [
  {
    field: "id",
    headerName: "ID",
    width: 120,
    hideable: false,
  },
  {
    field: "fullName",
    headerName: "Name",
    flex: 1,
    minWidth: 200,
  },
  {
    field: "email",
    headerName: "Email",
    flex: 1,
    minWidth: 220,
    hideable: false,
  },
  {
    field: "roles",
    headerName: "Roles",
    flex: 1,
    minWidth: 240,
    sortable: false,
    filterable: false,
    renderCell: (params) => {
      const roles = params.row.roles ?? [];
      if (!roles.length) return null;
      return (
        <Box sx={{ display: "flex", alignItems: "center", height: 1, width: 1 }}>
          <Stack direction="row" spacing={0.5} useFlexGap flexWrap="wrap">
            {roles.map((role: string) => (
              <Chip key={role} label={role} size="small" variant="outlined" />
            ))}
          </Stack>
        </Box>
      );
    },
  },
];
