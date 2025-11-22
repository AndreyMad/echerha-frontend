import { styled, Button } from "@mui/material";

export const DeleteButton = styled(Button)(({ theme }) => ({
  color: theme.palette.error.main,
  borderColor: theme.palette.error.main,
  "&:hover": {
    color: theme.palette.grey.A100,
    borderColor: theme.palette.error.main,
    backgroundColor: theme.palette.error.main,
  },
  "&:focus": {
    color: theme.palette.error.main,
    borderColor: theme.palette.error.main,
    backgroundColor: "transparent",
  },
  "&:focus-visible": {
    color: theme.palette.error.main,
    borderColor: theme.palette.error.main,
    backgroundColor: "transparent",
  },
  "&:active": {
    color: theme.palette.error.main,
    borderColor: theme.palette.error.main,
    backgroundColor: "transparent",
  },
}));
