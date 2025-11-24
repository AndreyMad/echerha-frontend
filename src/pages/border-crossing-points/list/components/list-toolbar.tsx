import { Button, Collapse } from "@mui/material";
import { BorderCrossingPointsFilters } from "./list-filters.tsx";
import { ResourceListToolbar } from "@components/resource-list";
import { RESOURCE_KEYS } from "@utils";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useState } from "react";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";

export const BorderCrossingPointsToolbar = () => {
  const [isFilterListOpened, setFilterListOpened] = useState(false);

  return (
    <>
      <ResourceListToolbar
        resourceName={RESOURCE_KEYS.BORDER_CROSSING_POINT.name}
        resourceApi={RESOURCE_KEYS.BORDER_CROSSING_POINT.api}
        toolbarActions={
          <>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setFilterListOpened(prev => !prev)}
              startIcon={!isFilterListOpened ? <FilterListIcon /> : <FilterListOffIcon />}
            >
              Filters
            </Button>
          </>
        }
      />

      <Collapse in={isFilterListOpened} unmountOnExit>
        <BorderCrossingPointsFilters />
      </Collapse>
    </>
  );
};

