import { Checkbox, FormControlLabel } from "@mui/material";
import { Controller } from "react-hook-form";
import type { CheckboxFieldProps } from "./checkbox-field.types";

export function CheckboxField<T extends Record<string, unknown>>({ form, name, label }: CheckboxFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormControlLabel control={<Checkbox checked={Boolean(field.value)} onChange={e => field.onChange(e.target.checked)} />} label={label} />
      )}
    />
  );
}
