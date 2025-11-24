import { GridColDef } from "@mui/x-data-grid";
import { LogDto } from "@dto";
import { Box } from "@mui/material";
import ReactJson from "react-json-view";

const formatDateTime = (value?: string | Date | null) => {
  if (!value) return "-";

  try {
    const date = typeof value === "string" ? new Date(value) : value;
    if (isNaN(date.getTime())) return "-";
    
    return date.toLocaleString("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Europe/Kyiv",
    });
  } catch {
    return "-";
  }
};

const JsonCell = ({ value }: { value?: string | null }) => {
  if (!value) return null;

  let parsedValue: any;
  try {
    parsedValue = JSON.parse(value);
  } catch {
    // Якщо не JSON, показуємо як текст
    return (
      <Box
        component="pre"
        sx={{
          whiteSpace: "pre-wrap",
          fontSize: "12px",
          margin: 0,
          padding: 1,
        }}
      >
        {value}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: "100%",
        minHeight: 300,
        maxHeight: 600,
        overflow: "auto",
        padding: 1,
        width: "100%",
        "& .react-json-view": {
          backgroundColor: "transparent !important",
          fontSize: "12px",
          lineHeight: 1.5,
          width: "100%",
        },
        "&::-webkit-scrollbar": {
          width: "8px",
          height: "8px",
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "rgba(0, 0, 0, 0.05)",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "rgba(0, 0, 0, 0.2)",
          borderRadius: "4px",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.3)",
          },
        },
      }}
    >
      <ReactJson
        src={parsedValue}
        theme="monokai"
        collapsed={2}
        displayDataTypes={false}
        displayObjectSize={true}
        enableClipboard={true}
        iconStyle="triangle"
        indentWidth={2}
        collapseStringsAfterLength={150}
        groupArraysAfterLength={50}
        style={{
          backgroundColor: "transparent",
        }}
      />
    </Box>
  );
};

export const createLogsColumns = (): GridColDef<LogDto>[] => [
  {
    field: "id",
    headerName: "ID",
    minWidth: 80,
  },
  {
    field: "timestamp",
    headerName: "Час",
    flex: 1,
    minWidth: 180,
    renderCell: params => {
      const formatted = formatDateTime(params.value);
      return formatted || "-";
    },
  },
  {
    field: "method",
    headerName: "Метод",
    minWidth: 100,
  },
  {
    field: "statusCode",
    headerName: "Статус",
    minWidth: 100,
  },
  {
    field: "url",
    headerName: "URL",
    flex: 1,
    minWidth: 200,
  },
  {
    field: "request",
    headerName: "Запит",
    flex: 1,
    minWidth: 500,
    width: 500,
    renderCell: params => <JsonCell value={params.value} />,
    cellClassName: "json-cell",
  },
  {
    field: "response",
    headerName: "Відповідь",
    flex: 1,
    minWidth: 500,
    width: 500,
    renderCell: params => <JsonCell value={params.value} />,
    cellClassName: "json-cell",
  },
];


