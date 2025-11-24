import { createFilterFactoryStore } from "@stores/filters-factory";

export interface BorderCrossingPointFilters {
  country?: string;
  name?: string;
  eCherhaId?: string;
}

export const initialBorderCrossingPointFilters: BorderCrossingPointFilters = {
  country: "",
  name: "",
  eCherhaId: "",
};

export const useBorderCrossingPointsFiltersStore = createFilterFactoryStore<BorderCrossingPointFilters>(
  initialBorderCrossingPointFilters,
);

