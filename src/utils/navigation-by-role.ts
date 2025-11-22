import { NAVIGATION, PermittedNavigationItem } from "../navigation";
import { USER_ROLE } from "@types";
import { Navigation } from "@toolpad/core";

const canView = (item: PermittedNavigationItem, userRoles: USER_ROLE[]) => {
  if (!("roles" in item) || !item.roles || item.roles.length === 0) return true;
  return item.roles.some(role => userRoles.includes(role));
};

const isStructural = (item: PermittedNavigationItem): boolean => {
  return item.kind === "header" || item.kind === "divider";
};

export const filterNavigationByRole = (userRoles: USER_ROLE[]): Navigation => {
  const accessible = NAVIGATION.filter(item => canView(item, userRoles));

  const result = accessible.reduce<PermittedNavigationItem[]>((acc, item, idx) => {
    if (isStructural(item)) {
      const hasNextVisible = accessible
        .slice(idx + 1)
        .some(next => !isStructural(next));
      if (hasNextVisible) acc.push(item);
    } else {
      acc.push(item);
    }
    return acc;
  }, []);

  return result as Navigation;
};
