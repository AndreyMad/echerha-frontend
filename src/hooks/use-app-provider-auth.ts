import type { Session } from "@toolpad/core/AppProvider";
import { useAuthStore } from "@stores";
import { useNavigate } from "react-router";

export const useAppProviderAuth = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const session: Session | null = user
    ? {
        user: {
          name: user.fullName,
          email: user.email,
        },
      }
    : null;

  const authentication = {
    signIn: async () => {
      return "";
    },
    signOut: () => {
      logout();
      navigate("/login");
    },
  };

  return {
    session,
    authentication,
  };
};
