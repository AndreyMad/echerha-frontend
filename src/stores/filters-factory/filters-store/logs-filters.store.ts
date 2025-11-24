import { createFilterFactoryStore } from "@stores/filters-factory";

export interface LogFilters {
  url?: string;
  method?: string;
  dateFrom?: string;
  dateTo?: string;
}

export const initialLogsFilters: LogFilters = {
  url: "",
  method: "",
  dateFrom: "",
  dateTo: "",
};

export const useLogsFiltersStore = createFilterFactoryStore<LogFilters>(initialLogsFilters);


