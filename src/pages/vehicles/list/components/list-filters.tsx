import { Box, Autocomplete } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { FilterForm, Input } from "@components";
import { initialVehiclesFilters, useVehiclesFiltersStore } from "@stores";
import { VehicleFiltersForm, vehicleFiltersSchema } from "./list-filters.types";
import { Controller, useForm } from "react-hook-form";
import { useEffect } from "react";
import { VehicleStatus } from "@dto";

export const VehiclesFilters = () => {
  const { filters, setFilters, resetFilters, applyFilters } = useVehiclesFiltersStore();

  const form = useForm<VehicleFiltersForm>({
    resolver: zodResolver(vehicleFiltersSchema),
    defaultValues: initialVehiclesFilters,
  });

  useEffect(() => {
    form.reset(filters);
  }, [filters, form]);

  const onSubmit = (values: VehicleFiltersForm) => {
    setFilters(values);
    applyFilters();
  };

  const handleReset = () => {
    form.reset();
    resetFilters(initialVehiclesFilters);
  };

  return (
    <FilterForm
      form={form}
      onSubmit={onSubmit}
      onReset={handleReset}
    >
      <Box sx={{ display: "flex", maxWidth: 800, gap: 2, flexWrap: "wrap" }}>
        <Controller
          name="plateNumber"
          control={form.control}
          render={({ field }) => <Input {...field} label="Номер авто" placeholder="Введіть номер авто" variant="outlined" />}
        />
        <Controller
          name="positionNumber"
          control={form.control}
          render={({ field }) => <Input {...field} label="Позиція" placeholder="Введіть позицію" variant="outlined" />}
        />
        <Controller
          name="eCherhaId"
          control={form.control}
          render={({ field }) => <Input {...field} label="ID eCherha" placeholder="Введіть ID eCherha" variant="outlined" />}
        />
        <Controller
          name="status"
          control={form.control}
          render={({ field }) => (
            <Autocomplete
              options={Object.values(VehicleStatus)}
              value={field.value || null}
              onChange={(_e, value) => field.onChange(value)}
              renderInput={(params) => (
                <Input
                  {...params}
                  label="Статус"
                  placeholder="Виберіть статус"
                  variant="outlined"
                />
              )}
              sx={{ minWidth: 200 }}
            />
          )}
        />
      </Box>
    </FilterForm>
  );
};


