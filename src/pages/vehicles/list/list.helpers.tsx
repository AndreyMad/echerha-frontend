import { Chip } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import { VehicleDto, VehicleStatus } from "@dto";

const getStatusLabel = (status: VehicleStatus) => {
  const labels: Record<VehicleStatus, string> = {
    [VehicleStatus.WAITING]: "Очікування",
    [VehicleStatus.ENTRANCE]: "В'їзд",
    [VehicleStatus.CONTROL]: "Контроль",
    [VehicleStatus.CANCELED]: "Скасовано",
    [VehicleStatus.FINISHED]: "Завершено",
  };
  return labels[status] || status;
};

const getStatusColor = (status: VehicleStatus) => {
  const colors: Record<VehicleStatus, "default" | "primary" | "success" | "warning" | "error"> = {
    [VehicleStatus.WAITING]: "warning",
    [VehicleStatus.ENTRANCE]: "primary",
    [VehicleStatus.CONTROL]: "info",
    [VehicleStatus.CANCELED]: "error",
    [VehicleStatus.FINISHED]: "success",
  };
  return colors[status] || "default";
};

export const createVehiclesColumns = (): GridColDef<VehicleDto>[] => [
  {
    field: "id",
    headerName: "ID",
    width: 120,
    hideable: false,
  },
  {
    field: "plateNumber",
    headerName: "Номер авто",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "positionNumber",
    headerName: "Позиція",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "semiTrailerNumber",
    headerName: "Номер причепа",
    flex: 1,
    minWidth: 180,
  },
  {
    field: "eCherhaId",
    headerName: "ID eCherha",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "status",
    headerName: "Статус",
    flex: 1,
    minWidth: 150,
    renderCell: (params) => {
      if (!params.row.status) return null;
      return (
        <Chip
          label={getStatusLabel(params.row.status)}
          color={getStatusColor(params.row.status)}
          size="small"
        />
      );
    },
  },
  {
    field: "confirmedAt",
    headerName: "Підтверджено",
    flex: 1,
    minWidth: 180,
    valueFormatter: (value) => {
      if (!value) return "";
      return new Date(value).toLocaleString("uk-UA");
    },
  },
  {
    field: "estimatedTime",
    headerName: "Очікуваний час",
    flex: 1,
    minWidth: 180,
    valueFormatter: (value) => {
      if (!value) return "";
      return new Date(value).toLocaleString("uk-UA");
    },
  },
  {
    field: "canceledAt",
    headerName: "Скасовано",
    flex: 1,
    minWidth: 180,
    valueFormatter: (value) => {
      if (!value) return "";
      return new Date(value).toLocaleString("uk-UA");
    },
  },
];


