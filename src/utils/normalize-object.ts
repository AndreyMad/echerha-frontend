export const normalizeObject = <T extends object>(object: T): Partial<T> => {
  return Object.fromEntries(
    Object.entries(object).filter(([_, v]) =>
      v !== ""
      && v !== undefined
      && v !== null
      && v !== false
      && !(Array.isArray(v) && v.length === 0),
    ),
  ) as Partial<T>;
};
