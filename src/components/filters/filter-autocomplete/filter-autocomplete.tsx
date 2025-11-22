import { Autocomplete } from "@mui/material";
import { Controller, FieldValues } from "react-hook-form";
import { Input } from "@components";
import { FilterAutocompleteProps } from "./filter-autocomplete.types.ts";

export function FilterAutocomplete<
  TFieldValues extends FieldValues,
  TOption extends string | number,
>({
  name,
  control,
  label,
  placeholder,
  options,
  getOptionLabel = option => String(option),
  disableClearable = false,
  multiple = false,
  loading = false,
  fullWidth = true,
}: FilterAutocompleteProps<TFieldValues, TOption>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Autocomplete
          {...field}
          value={field.value ?? (multiple ? [] : null)}
          multiple={multiple}
          options={options}
          onBlur={field.onBlur}
          disableClearable={disableClearable}
          loading={loading}
          onChange={(_, value) => field.onChange(value ?? null)}
          getOptionLabel={getOptionLabel}
          renderInput={params => (
            <Input
              {...params}
              label={label}
              placeholder={placeholder}
              error={!!fieldState.error}
              helperText={fieldState.error?.message || " "}
              fullWidth={fullWidth}
            />
          )}
        />
      )}
    />
  );
}
