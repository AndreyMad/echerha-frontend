import { Box, useMediaQuery } from "@mui/material";
import { FilterFormProps } from "@components/filters/filters-form/filters-form.types.ts";
import { FilterFormActions } from "../filters-form-actions";

export const hasFilterValues = (values: Record<string, any>) => {
  return Object.values(values).some((value) => {
    if (Array.isArray(value)) return value.length > 0;
    if (value instanceof Date) return true;
    return value !== "" && value !== null && value !== undefined && value !== false;
  });
};

export const FilterForm = <T extends object>({
  form,
  onSubmit,
  onReset,
  children,
}: FilterFormProps<T>) => {
  const isSmallScreen = useMediaQuery("(max-width:1024px)");

  const shouldDisableSearch = !form.formState.isDirty;
  const shouldDisableReset = !hasFilterValues(form.getValues());

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          flexDirection: isSmallScreen ? "column" : "row",
        }}
      >
        {children}
        <FilterFormActions
          onReset={onReset}
          disableSearch={shouldDisableSearch}
          disableReset={shouldDisableReset}
        />
      </Box>
    </form>
  );
};
