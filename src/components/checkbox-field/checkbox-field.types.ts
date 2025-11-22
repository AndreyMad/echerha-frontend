import type { FieldValues, Path } from "react-hook-form";
import type { MinimalFormApi } from "@components/form/form-api.types";

export type CheckboxFieldProps<T extends FieldValues = FieldValues> = {
  form: MinimalFormApi<T>;
  name: Path<T>;
  label: string;
};
