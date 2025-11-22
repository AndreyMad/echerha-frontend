import { UserDto } from "@dto";
import { USER_ROLE } from "@types";

export type AuthStore = {
  user: UserDto | null;
  token: string | null;
  isLoading: boolean;
  getRoles: () => USER_ROLE[];
  checkPermissions: (role: USER_ROLE) => boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hydrateSession: () => Promise<void>;
};
