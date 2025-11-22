import { createTheme } from "@mui/material";
import type {} from "@mui/x-data-grid/themeAugmentation";

export const theme = createTheme({
  palette: {
    background: {
      default: "#131A1D",
      paper: "#131A1D",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#808A8F",
    },
    primary: {
      main: "#00E340",
      light: "#0CD32C",
      dark: "#0EAE3B",
    },
    grey: {
      100: "#FFFFFF",
      900: "#CCD0D2",
      800: "#B3B9BC",
      700: "#808A8F",
      500: "#4D5B63",
      300: "#1D2B33",
      A100: "#131A1D",
    },
    action: {
      active: "#FFFFFF",
    },
    error: {
      main: "#FF5252",
      dark: "#3d1316",
    },
    info: {
      main: "#2196F3",
    },
    warning: {
      main: "#FBC000",
    },
    success: {
      main: "#4CAF50",
    },
  },
  typography: {
    fontFamily: "'Noto Sans', sans-serif",
    button: {
      fontSize: "16px",
      fontWeight: 700,
      lineHeight: 1,
    },
    h1: {
      fontSize: "34px",
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "21px",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h3: {
      fontSize: "18px",
      fontWeight: 400,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: 1.5,
    },
    body2: {
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: 1.5,
    },
    caption: {
      fontSize: "12px",
      fontWeight: 400,
      lineHeight: 1.5,
    },
  },
  components: {
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: "#1D2B33",
          borderBottom: "1px solid #00E340",
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          borderBottom: "1px solid #00E340",
          color: "#808A8F",
        },
        body: {
          borderBottom: "1px solid #1D2B33",
        },
        root: {
          whiteSpace: "nowrap",
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          display: "flex",
          alignItems: "center",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "8px",
          height: "48px",
          padding: "16px 24px",
          gap: "16px",
          fontSize: "inherit",
        },
        sizeSmall: {
          height: "36px",
        },
        outlined: {
          color: "#00E340",
          border: "solid 1px #00E340",
          "&:hover": {
            color: "#0CD32C",
            background: "#10DD0C1A",
          },
          "&:focus": {
            color: "#0EAE3B",
            background: "#09C03D59",
          },
          "&:disabled": {
            background: "#1D2B33",
            border: "solid 1px #808A8F",
            color: "#808A8F",
          },
        },
        contained: {
          background: "#00E340",
          color: "#131A1D",
          "&:hover": {
            background: "#0CD32C",
          },
          "&:focus": {
            background: "#0EAE3B",
          },
          "&:disabled": {
            background: "#4D5B63",
            color: "#1D2B33",
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 51,
          height: 31,
          padding: 0,
          background: "#4CAF50",
          borderRadius: "100px",
        },
        switchBase: {
          padding: 0,
          margin: 2,
          transitionDuration: "300ms",
          "&.Mui-checked": {
            "& + .MuiSwitch-track": {
              backgroundColor: "#4CAF50",
            },
            "& .MuiSwitch-thumb": {
              backgroundColor: "#FFFFFF",
            },
          },
        },
        thumb: {
          boxSizing: "border-box",
          width: 27,
          height: 27,
          backgroundColor: "#808A8F",
          opacity: 1,
          transition: "background-color 300ms",
        },
        track: {
          backgroundColor: "#4D5B63",
          opacity: 1,
          transition: "background-color 300ms",
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        root: {
          "&:before": {
            borderBottom: "none",
          },
          "&:hover:not(.Mui-disabled):before": {
            borderBottom: "none",
          },
          "&:after": {
            borderBottom: "none",
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          backgroundColor: "#1D2B33",
          borderRadius: "8px",
          border: "none",
          width: "100%",
          fontSize: "14px",
          fontWeight: 400,
          lineHeight: 1,
          padding: "0px 12px",
          ...(ownerState.size === "small" && {
            minHeight: "40px",
          }),
          ...(ownerState.size === "medium" && {
            minHeight: "48px",
          }),
        }),
        input: {
          padding: 0,
          "&.Mui-disabled": {
            WebkitTextFillColor: "#4D5B63",
          },
          "&:-webkit-autofill": {
            transitionDelay: "9999s",
            WebkitBoxShadow: "0 0 0 1000px #1D2B33 inset",
          },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root .MuiAutocomplete-input": {
            padding: 0,
          },
          "& .MuiAutocomplete-endAdornment": {
            "svg > path": {
              fill: "#00E340",
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
        },
        input: {
          padding: 0,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "medium",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
            padding: 0,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: "auto",
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          backgroundColor: "#1D2B33",
        },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: "none",
          "& .MuiTablePagination-select": {
            maxWidth: "100px",
            backgroundColor: "transparent",
          },
          "& .MuiDataGrid-filler": {
            display: "none",
          },
          "& .MuiDataGrid-cell": {
            "&:focus": { outline: "none" },
            border: "none",
          },
          "& .MuiDataGrid-row:nth-of-type(even)": {
            backgroundColor: "#1e2c32",
            "&:hover": {
              background: "#1e2c32",
            },
          },
          "& .MuiDataGrid-row--borderBottom": {
            "& .MuiDataGrid-columnHeader": {
              backgroundColor: "#1D2B33",
              border: "none",
              borderBottom: "1px solid #00E340",
            },
          },
          "& .MuiDataGrid-footerContainer": { border: "none", borderTop: "1px solid #00E340" },
          "& .MuiDataGrid-cell:focus-within": {
            outline: "none",
            outlineOffset: "0px",
          },
          "& .MuiDataGrid-virtualScroller": {
            overflowX: "auto",
            paddingBottom: "16px",
          },
        },
      },
    },
  },
});
