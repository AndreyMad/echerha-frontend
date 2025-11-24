import type { Branding } from "@toolpad/core/AppProvider";
import { PeopleAlt, ElectricCar, BorderAll, Article } from "@mui/icons-material";
import { PermittedNavigationItem } from "./navigation.types.ts";
import { USER_ACCESS } from "@utils/user-access.ts";

export const NAVIGATION: PermittedNavigationItem[] = [
  {
    segment: "users",
    title: "Users",
    icon: <PeopleAlt />,
    roles: USER_ACCESS.users.read,
  },
  {
    segment: "vehicles",
    title: "Vehicles",
    icon: <ElectricCar />,
    roles: USER_ACCESS.vehicles.read,
  },
  {
    segment: "border-crossing-points",
    title: "Border Crossing Points",
    icon: <BorderAll />,
    roles: USER_ACCESS.borderCrossingPoints.read,
  },
  {
    segment: "logs",
    title: "Logs",
    icon: <Article />,
    roles: USER_ACCESS.logs.read,
  },
];

export const BRANDING: Branding = {
  title: "Echerha Control",
  logo: undefined,
};
