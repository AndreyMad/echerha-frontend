import { Controller, FieldValues } from "react-hook-form";
import { Checkbox, FormControlLabel } from "@mui/material";
import { FilterCheckboxProps } from "./filter-checkbox.types.ts";

export function FilterCheckbox<TFieldValues extends FieldValues>({
  name,
  control,
  label,
}: FilterCheckboxProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          sx={{ height: "fit-content" }}
          control={
            <Checkbox
              checked={!!field.value}
              onChange={e => field.onChange(e.target.checked)}
              onBlur={field.onBlur}
            />
          }
          label={label}
        />
      )}
    />
  );
}
