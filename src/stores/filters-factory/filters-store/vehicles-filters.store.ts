import { createFilterFactoryStore } from "@stores/filters-factory";
import { VehicleStatus } from "@dto";

export interface VehicleFilters {
  plateNumber?: string;
  positionNumber?: string;
  eCherhaId?: string;
  status?: VehicleStatus;
}

export const initialVehiclesFilters: VehicleFilters = {
  plateNumber: "",
  positionNumber: "",
  eCherhaId: "",
};

export const useVehiclesFiltersStore = createFilterFactoryStore<VehicleFilters>(
  initialVehiclesFilters,
);


