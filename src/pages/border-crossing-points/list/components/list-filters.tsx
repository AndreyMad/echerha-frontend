import { Box } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { FilterForm, Input } from "@components";
import { initialBorderCrossingPointFilters, useBorderCrossingPointsFiltersStore } from "@stores";
import { BorderCrossingPointFiltersForm, borderCrossingPointFiltersSchema } from "./list-filters.types";
import { Controller, useForm } from "react-hook-form";
import { useEffect } from "react";

export const BorderCrossingPointsFilters = () => {
  const { filters, setFilters, resetFilters, applyFilters } = useBorderCrossingPointsFiltersStore();

  const form = useForm<BorderCrossingPointFiltersForm>({
    resolver: zodResolver(borderCrossingPointFiltersSchema),
    defaultValues: initialBorderCrossingPointFilters,
  });

  useEffect(() => {
    form.reset(filters);
  }, [filters, form]);

  const onSubmit = (values: BorderCrossingPointFiltersForm) => {
    setFilters(values);
    applyFilters();
  };

  const handleReset = () => {
    form.reset();
    resetFilters(initialBorderCrossingPointFilters);
  };

  return (
    <FilterForm
      form={form}
      onSubmit={onSubmit}
      onReset={handleReset}
    >
      <Box sx={{ display: "flex", maxWidth: 800, gap: 2, flexWrap: "wrap" }}>
        <Controller
          name="name"
          control={form.control}
          render={({ field }) => <Input {...field} label="Назва" placeholder="Введіть назву" variant="outlined" />}
        />
        <Controller
          name="country"
          control={form.control}
          render={({ field }) => <Input {...field} label="Країна" placeholder="Введіть країну" variant="outlined" />}
        />
        <Controller
          name="eCherhaId"
          control={form.control}
          render={({ field }) => <Input {...field} label="ID eCherha" placeholder="Введіть ID eCherha" variant="outlined" />}
        />
      </Box>
    </FilterForm>
  );
};



