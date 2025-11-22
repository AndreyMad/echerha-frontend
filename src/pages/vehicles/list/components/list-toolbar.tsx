import { GridToolbarContainer } from "@mui/x-data-grid";
import { VehiclesFilters } from "./list-filters.tsx";

export const VehiclesToolbar = () => {
  return (
    <GridToolbarContainer>
      <VehiclesFilters />
    </GridToolbarContainer>
  );
};


