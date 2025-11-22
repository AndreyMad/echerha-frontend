import { useAuthStore } from "@stores";
import { data, redirect } from "react-router";
import { USER_ROLE } from "@types";
import { decodeToken } from "@utils";

const privateLoader = async () => {
  const { hydrateSession, token } = useAuthStore.getState();

  if (!token) {
    return redirect("/login");
  }

  await hydrateSession();

  return null;
};

const publicLoader = () => {
  if (localStorage.getItem("token")) {
    return redirect("/");
  }
  return null;
};

const roleBasedLoader = (requiredRoles: USER_ROLE[]) => () => {
  const userRoles: USER_ROLE[] = decodeToken()?.roles ?? [];

  const hasAccess = requiredRoles.some((role: USER_ROLE) => userRoles.includes(role));

  if (!hasAccess) {
    throw data({ message: "Access Forbidden" }, { status: 403 });
  }

  return null;
};

export { privateLoader, publicLoader, roleBasedLoader };
