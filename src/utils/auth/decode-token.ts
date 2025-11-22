import { jwtDecode } from "jwt-decode";
import { DecodedToken } from "./decode-token.types";

export const decodeToken = (): DecodedToken | null => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return jwtDecode<DecodedToken>(token);
  } catch {
    return null;
  }
};
