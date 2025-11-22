import { Box, Button, styled, Typography } from "@mui/material";
import "@utils/maintenanceFont.css";

export const MaintenanceWrapper = styled(Box)({
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  gap: "20px",
  color: "#00FF00",
  padding: 50,
});

export const MaintenanceText = styled(Typography)({
  fontFamily: "'Press Start 2P', cursive",
  fontSize: "3rem",
});

export const MaintenanceSubtitle = styled(Typography)({
  fontFamily: "'Press Start 2P', cursive",
  fontSize: "1.5rem",
});

export const MaintenanceButton = styled(Button)({
  fontFamily: "'Press Start 2P', cursive",
  fontSize: "14px",
});
