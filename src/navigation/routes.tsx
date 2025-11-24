import { createBrowserRouter, Navigate } from "react-router";
import { App } from "../App.tsx";
import { RootLayout } from "@layouts";
import {
  Login,
  NotFound,
  Users,
  Vehicles,
  BorderCrossingPoints,
  Logs,
} from "@pages";
import { UserCreate, UserEdit } from "@pages/users";
import { BorderCrossingPointCreate, BorderCrossingPointEdit } from "@pages/border-crossing-points";
import { privateLoader, publicLoader, roleBasedLoader } from "@utils";
import { Forbidden403 } from "@pages/forbidden-403.tsx";
import { USER_ACCESS } from "@utils/user-access.ts";

export const routes = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
    loader: publicLoader,
  },
  {
    path: "/",
    Component: App,
    loader: privateLoader,
    children: [
      {
        Component: RootLayout,
        errorElement: <Forbidden403 />,
        children: [
          { index: true, element: <Navigate to="/users" replace /> },
          {
            path: "users",
            children: [
              { index: true, Component: Users, loader: roleBasedLoader(USER_ACCESS.users.read) },
              { path: "create", Component: UserCreate, loader: roleBasedLoader(USER_ACCESS.users.create) },
              { path: ":id/edit", Component: UserEdit, loader: roleBasedLoader(USER_ACCESS.users.update) },
            ],
          },
          {
            path: "vehicles",
            children: [
              { index: true, Component: Vehicles, loader: roleBasedLoader(USER_ACCESS.users.read) },
            ],
          },
          {
            path: "logs",
            children: [
              { index: true, Component: Logs, loader: roleBasedLoader(USER_ACCESS.logs.read) },
            ],
          },
          {
            path: "border-crossing-points",
            children: [
              { index: true, Component: BorderCrossingPoints, loader: roleBasedLoader(USER_ACCESS.users.read) },
              { path: "create", Component: BorderCrossingPointCreate, loader: roleBasedLoader(USER_ACCESS.users.create) },
              { path: ":id/edit", Component: BorderCrossingPointEdit, loader: roleBasedLoader(USER_ACCESS.users.update) },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
