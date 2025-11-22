export interface FiltersFactoryStore<T extends object> {
  filters: T;
  appliedFilters: Partial<T>;
  setFilters: (newFilters: Partial<T>) => void;
  applyFilters: () => void;
  resetFilters: (initialState: T) => void;
  setAllFilters: (newFilters: T) => void;
}
