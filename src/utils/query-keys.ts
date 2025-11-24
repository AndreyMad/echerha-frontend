const createQueryKeys = <T extends string>(resource: T) => {
  return {
    LIST: `${resource}:list` as const,
    CREATE: `${resource}:create` as const,
    UPDATE: `${resource}:update` as const,
    DELETE: `${resource}:delete` as const,
    ITEM: `${resource}:item` as const,
  };
};

export const QUERY_KEYS = {
  USERS: createQueryKeys("users"),
  VEHICLES: createQueryKeys("vehicles"),
  BORDER_CROSSING_POINTS: createQueryKeys("border-crossing-points"),
  LOGS: createQueryKeys("logs"),
} as const;
