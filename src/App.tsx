import { ReactRouterAppProvider } from "@toolpad/core/react-router";
import { Outlet } from "react-router";
import { Box, CircularProgress, CssBaseline } from "@mui/material";
import { BRANDING } from "./navigation";
import { useAppProviderAuth } from "@hooks";
import { theme } from "@providers";
import { useAuthStore } from "@stores";
import { AppProvider } from "@toolpad/core";
import { filterNavigationByRole } from "@utils";
import { useMemo } from "react";

export const App = () => {
  const { isLoading, getRoles } = useAuthStore();
  const { session, authentication } = useAppProviderAuth();
  const userRoles = getRoles();
  const navigation = useMemo(
    () => filterNavigationByRole(userRoles),
    [userRoles],
  );

  if (isLoading) {
    return (
      <AppProvider theme={theme}>
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
          <CircularProgress />
        </Box>
      </AppProvider>

    );
  }

  return (
    <>
      <CssBaseline />
      <ReactRouterAppProvider
        navigation={navigation}
        branding={BRANDING}
        theme={theme}
        session={session}
        authentication={authentication}
      >
        <Outlet />
      </ReactRouterAppProvider>
    </>
  );
};
