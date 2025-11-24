import { USER_ROLE } from "@types";

export const USER_ACCESS = {
  borderCrossingPoints: {
    read: [USER_ROLE.ADMIN],
    create: [USER_ROLE.ADMIN],
    update: [USER_ROLE.ADMIN],
    delete: [USER_ROLE.ADMIN],
  },
  users: {
    read: [USER_ROLE.ADMIN, USER_ROLE.HR],
    create: [USER_ROLE.ADMIN],
    update: [USER_ROLE.ADMIN],
    delete: [USER_ROLE.ADMIN],
  },
  vehicles: {
    read: [USER_ROLE.ADMIN],
    create: [USER_ROLE.ADMIN],
    update: [USER_ROLE.ADMIN],
    delete: [USER_ROLE.ADMIN],
  },
  logs: {
    read: [USER_ROLE.ADMIN],
  },
} as const;
