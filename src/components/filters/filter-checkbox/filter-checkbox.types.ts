import { Control, FieldValues, Path } from "react-hook-form";

export interface FilterCheckboxProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
}
