import { USER_ROLE } from "@types";

export type DecodedToken = {
  id: number;
  email: string;
  roles: USER_ROLE[];
  iat: number;
  exp?: number;
};
