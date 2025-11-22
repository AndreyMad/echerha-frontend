import { Button, Collapse } from "@mui/material";
import { UsersFilters } from "./list-filters";
import { ResourceListToolbar } from "@components/resource-list";
import { RESOURCE_KEYS } from "@utils";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useState } from "react";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";

export const UsersToolbar = () => {
  const [isFilterListOpened, setFilterListOpened] = useState(false);

  return (
    <>
      <ResourceListToolbar
        resourceName={RESOURCE_KEYS.USER.name}
        resourceApi={RESOURCE_KEYS.USER.api}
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
        <UsersFilters/>
      </Collapse>
    </>
  );
};
