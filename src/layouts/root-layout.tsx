import { Outlet } from "react-router";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { PageContainer } from "@toolpad/core";

export const RootLayout = () => {
  return (
    <DashboardLayout>
      <PageContainer
        breadcrumbs={[]}
        maxWidth={false}
        title=""
        sx={{
          "& > .MuiStack-root:first-of-type": {
            margin: 0,
            padding: 0,
          },
        }}
      >
        <Outlet />
      </PageContainer>

    </DashboardLayout>
  );
};
