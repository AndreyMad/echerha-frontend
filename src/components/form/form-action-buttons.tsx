import { Button, Stack } from "@mui/material";
import { FormActionButtonsProps } from "./form-action-buttons.types";

export const FormActionButtons = ({
  isDisabled = false,
  onCancel,
}: FormActionButtonsProps) => {
  return (
    <Stack direction="row" sx={{ mt: 2 }} spacing={2} width="100%">
      <Button
        type="submit"
        variant="contained"
        disabled={isDisabled}
        sx={{ flex: 1, minWidth: 0 }}
      >
        Save
      </Button>
      <Button
        variant="outlined"
        disabled={isDisabled}
        onClick={onCancel}
        sx={{ flex: 1, minWidth: 0 }}
      >
        Cancel
      </Button>
    </Stack>
  );
};
