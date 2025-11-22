import {
  Control,
  FieldValues,
  UseFormGetValues,
  UseFormSetValue,
  UseFormClearErrors,
} from "react-hook-form";

export type MinimalFormApi<TFieldValues extends FieldValues = FieldValues> = {
  control: Control<TFieldValues>;
  getValues: UseFormGetValues<TFieldValues>;
  setValue: UseFormSetValue<TFieldValues>;
  clearErrors: UseFormClearErrors<TFieldValues>;
};
