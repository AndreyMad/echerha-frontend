import { Controller, useForm } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, MenuItem } from "@mui/material";
import { FilterForm, Input } from "@components";
import { LogsFiltersForm, logsFiltersSchema } from "./list-filters.types";
import { initialLogsFilters, useLogsFiltersStore } from "@stores";

const methodOptions = ["GET", "POST", "PATCH", "DELETE"];

export const LogsFilters = () => {
  const { filters, setFilters, applyFilters, resetFilters } = useLogsFiltersStore();

  const form = useForm<LogsFiltersForm>({
    resolver: zodResolver(logsFiltersSchema),
    defaultValues: initialLogsFilters,
  });

  useEffect(() => {
    form.reset(filters);
  }, [filters, form]);

  const onSubmit = (values: LogsFiltersForm) => {
    setFilters(values);
    applyFilters();
  };

  const handleReset = () => {
    form.reset();
    resetFilters(initialLogsFilters);
  };

  return (
    <FilterForm form={form} onSubmit={onSubmit} onReset={handleReset}>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, maxWidth: 900 }}>
        <Controller
          name="url"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="URL"
              placeholder="Введіть URL"
            />
          )}
        />
        <Controller
          name="method"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              select
              label="Метод"
              placeholder="Оберіть метод"
            >
              <MenuItem value="">Усі</MenuItem>
              {methodOptions.map(method => (
                <MenuItem key={method} value={method}>
                  {method}
                </MenuItem>
              ))}
            </Input>
          )}
        />
        <Controller
          name="dateFrom"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              type="datetime-local"
              label="Дата від"
              InputLabelProps={{ shrink: true }}
            />
          )}
        />
        <Controller
          name="dateTo"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              type="datetime-local"
              label="Дата до"
              InputLabelProps={{ shrink: true }}
            />
          )}
        />
      </Box>
    </FilterForm>
  );
};


