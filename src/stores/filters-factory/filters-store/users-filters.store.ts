import { createFilterFactoryStore } from "@stores/filters-factory";

export interface UserFilters {
  fullName?: string;
  email?: string;
}

export const initialUsersFilters: UserFilters = {
  fullName: "",
  email: "",
};

export const useUsersFiltersStore = createFilterFactoryStore<UserFilters>(
  initialUsersFilters,
);
