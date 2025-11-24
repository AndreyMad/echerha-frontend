import { Button, Collapse } from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import { useState } from "react";
import { ResourceListToolbar } from "@components";
import { RESOURCE_KEYS } from "@utils";
import { LogsFilters } from "./list-filters";

export const LogsToolbar = () => {
  const [isFilterListOpened, setFilterListOpened] = useState(false);

  return (
    <>
      <ResourceListToolbar
        resourceName={RESOURCE_KEYS.LOG.name}
        resourceApi={RESOURCE_KEYS.LOG.api}
        hideCreateButton
        toolbarActions={
          <Button
            variant="outlined"
            size="small"
            onClick={() => setFilterListOpened(prev => !prev)}
            startIcon={!isFilterListOpened ? <FilterListIcon /> : <FilterListOffIcon />}
          >
            Filters
          </Button>
        }
      />

      <Collapse in={isFilterListOpened} unmountOnExit>
        <LogsFilters />
      </Collapse>
    </>
  );
};


