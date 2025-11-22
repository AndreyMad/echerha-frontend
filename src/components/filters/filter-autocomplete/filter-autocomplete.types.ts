import { Control, FieldValues, Path } from "react-hook-form";

export interface FilterAutocompleteProps<
  TFieldValues extends FieldValues,
  TOption extends string | number,
> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  placeholder?: string;
  options: TOption[];
  getOptionLabel?: (option: TOption) => string;
  disableClearable?: boolean;
  multiple?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}
