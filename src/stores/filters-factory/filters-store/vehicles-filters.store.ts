import { createFilterFactoryStore } from "@stores/filters-factory";
import { VehicleStatus } from "@dto";

export interface VehicleFilters {
  plateNumber?: string;
  positionNumber?: string;
  eCherhaId?: string;
  semiTrailerNumber?: string;
  status?: VehicleStatus;
}

export const initialVehiclesFilters: VehicleFilters = {
  plateNumber: "",
  positionNumber: "",
  eCherhaId: "",
  semiTrailerNumber: "",
};

export const useVehiclesFiltersStore = createFilterFactoryStore<VehicleFilters>(
  initialVehiclesFilters,
);


