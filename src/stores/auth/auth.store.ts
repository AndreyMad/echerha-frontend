import { create } from "zustand";
import httpClient from "@api/httpClient.ts";
import { AuthStore } from "./auth-store.types";

import { decodeToken } from "@utils";
import { USER_ROLE } from "@types";

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: localStorage.getItem("token"),
  isLoading: true,

  getRoles: (): USER_ROLE[] => {
    const decodedToken = decodeToken();
    return decodedToken?.roles ?? [];
  },

  checkPermissions: (role: USER_ROLE): boolean => {
    const userRoles = get().getRoles();
    return userRoles.includes(role);
  },

  hydrateSession: async () => {
    if (get().user && !get().isLoading) {
      return;
    }

    if (!get().token) {
      set({ isLoading: false });
      return;
    }

    try {
      const response = await httpClient.get("/auth/me");
      set({ user: response.data, isLoading: false });
    } catch {
      get().logout();
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    try {
      const response = await httpClient.post("/auth/login", { email, password });

      const { token, ...user } = response.data;

      localStorage.setItem("token", token);

      set({ token, user });

      return true;
    } catch {
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null, isLoading: true });
  },
}));
