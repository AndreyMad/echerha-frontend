import { SubmitHandler, UseFormReturn } from "react-hook-form";
import { ReactNode } from "react";

export interface FilterFormProps<T extends object> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  onReset: () => void;
  children: ReactNode;
}
