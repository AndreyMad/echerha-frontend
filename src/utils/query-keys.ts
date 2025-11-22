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
} as const;
