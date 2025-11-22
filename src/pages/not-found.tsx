import { useNavigate } from "react-router";
import { AppProvider } from "@toolpad/core";
import { theme } from "@providers/theme.tsx";
import { MaintenanceButton, MaintenanceSubtitle, MaintenanceText, MaintenanceWrapper } from "@components";

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <AppProvider theme={theme}>
      <MaintenanceWrapper>
        <MaintenanceText>
          404
        </MaintenanceText>
        <MaintenanceText>
          Not Found
        </MaintenanceText>
        <MaintenanceSubtitle>
          Sorry we can't find the page you are looking for...
        </MaintenanceSubtitle>
        <MaintenanceButton variant="contained" onClick={() => navigate("/")}>
          Return back
        </MaintenanceButton>
      </MaintenanceWrapper>
    </AppProvider>

  );
};
