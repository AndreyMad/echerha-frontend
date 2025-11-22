import { Stack, Button } from "@mui/material";
import { FilterFormActionsProps } from "./filters-form-actions.types";

export const FilterFormActions = ({
  onReset,
  disableSearch = false,
  disableReset = false,
}: FilterFormActionsProps) => {
  return (
    <Stack direction="row" spacing={1} sx={{ mt: "24px" }}>
      <Button variant="contained" type="submit" disabled={disableSearch} sx={{ width: "100%" }}>
        Search
      </Button>
      <Button variant="outlined" onClick={onReset} disabled={disableReset} sx={{ width: "100%" }}>
        Reset
      </Button>
    </Stack>
  );
};
