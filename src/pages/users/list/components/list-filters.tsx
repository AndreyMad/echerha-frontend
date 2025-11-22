import { Box } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { FilterForm, Input } from "@components";
import { initialUsersFilters, useUsersFiltersStore } from "@stores";
import { UserFiltersForm, userFiltersSchema } from "./list-filters.types";
import { Controller, useForm } from "react-hook-form";
import { useEffect } from "react";

export const UsersFilters = () => {
  const { filters, setFilters, resetFilters, applyFilters } = useUsersFiltersStore();

  const form = useForm<UserFiltersForm>({
    resolver: zodResolver(userFiltersSchema),
    defaultValues: initialUsersFilters,
  });

  useEffect(() => {
    form.reset(filters);
  }, [filters, form]);

  const onSubmit = (values: UserFiltersForm) => {
    setFilters(values);
    applyFilters();
  };

  const handleReset = () => {
    form.reset();
    resetFilters(initialUsersFilters);
  };

  return (
    <FilterForm
      form={form}
      onSubmit={onSubmit}
      onReset={handleReset}
    >
      <Box sx={{ display: "flex", maxWidth: 500, gap: 2 }}>
        <Controller
          name="fullName"
          control={form.control}
          render={({ field }) => <Input {...field} label="Full name" placeholder="Enter full name" variant="outlined" />}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field }) => <Input {...field} label="Email" placeholder="Enter email" variant="outlined" />}
        />
      </Box>
    </FilterForm>
  );
};
