import type { GridColDef } from "@mui/x-data-grid";
import { BorderCrossingPointDto } from "@dto";

export const createBorderCrossingPointsColumns = (): GridColDef<BorderCrossingPointDto>[] => [
  {
    field: "id",
    headerName: "ID",
    width: 120,
    hideable: false,
  },
  {
    field: "name",
    headerName: "Назва",
    flex: 1,
    minWidth: 200,
  },
  {
    field: "country",
    headerName: "Країна",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "eCherhaId",
    headerName: "ID eCherha",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "activeQueuesCount",
    headerName: "Активних черг",
    flex: 1,
    minWidth: 150,
    type: "number",
  },
  {
    field: "waitTime",
    headerName: "Час очікування (хв)",
    flex: 1,
    minWidth: 180,
    type: "number",
    valueFormatter: (value) => {
      if (!value) return "";
      return `${value} хв`;
    },
  },
  {
    field: "isActive",
    headerName: "Активний",
    flex: 1,
    minWidth: 120,
    type: "boolean",
    renderCell: (params) => {
      return params.value ? "Так" : "Ні";
    },
  },
];

