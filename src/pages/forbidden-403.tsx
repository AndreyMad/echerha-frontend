import { AppProvider } from "@toolpad/core";
import { theme } from "@providers";
import { useNavigate } from "react-router";
import { MaintenanceButton, MaintenanceSubtitle, MaintenanceText, MaintenanceWrapper } from "@components";

export const Forbidden403 = () => {
  const navigate = useNavigate();

  return (
    <AppProvider theme={theme}>
      <MaintenanceWrapper>
        <MaintenanceText>
          403
        </MaintenanceText>
        <MaintenanceText>Access forbidden</MaintenanceText>
        <MaintenanceSubtitle>Can`t let u in...</MaintenanceSubtitle>
        <MaintenanceButton variant="contained" onClick={() => navigate("/")}>
          Return back
        </MaintenanceButton>
      </MaintenanceWrapper>
    </AppProvider>
  );
};
