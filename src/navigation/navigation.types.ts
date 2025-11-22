import { NavigationItem } from "@toolpad/core";
import { USER_ROLE } from "@types";

export type PermittedNavigationItem = NavigationItem & {
  roles?: USER_ROLE[];
};
