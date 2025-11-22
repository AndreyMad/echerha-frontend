import { Stack, Autocomplete } from "@mui/material";
import { useNavigate } from "react-router";
import { useUserCreate } from "@hooks/api";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useSnackbar } from "notistack";
import { CreateUserFormData, createUserSchema } from "@api";
import { extractErrorMessage } from "@utils";
import { FormActionButtons, Input } from "@components";
import { USER_ROLE } from "@types";

export const UserCreate = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const createUser = useUserCreate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { fullName: "", email: "", password: "", roles: [] },
  });

  const onSubmit = (data: CreateUserFormData) => {
    setIsLoading(true);

    createUser
      .mutateAsync({
        ...data,
        roles: data.roles ?? [],
      })
      .then(() => {
        enqueueSnackbar("User created", { variant: "success" });
        navigate("/users");
      })
      .catch((e) => {
        const message = extractErrorMessage(e);
        enqueueSnackbar(message, { variant: "error" });
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} autoComplete="off">
      <Stack spacing={2} margin={"auto"} maxWidth={480}>
        <Controller
          name="fullName"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Full Name"
              placeholder="Enter full name"
              error={!!form.formState.errors.fullName}
              helperText={form.formState.errors.fullName?.message}
            />
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Email"
              placeholder="Enter email"
              type="email"
              error={!!form.formState.errors.email}
              helperText={form.formState.errors.email?.message}
            />
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Password"
              placeholder="Enter password"
              type="password"
              error={!!form.formState.errors.password}
              helperText={form.formState.errors.password?.message}
            />
          )}
        />

        <Controller
          name="roles"
          control={form.control}
          render={({ field }) => (
            <Autocomplete
              multiple
              options={Object.values(USER_ROLE)}
              value={field.value}
              onChange={(_e, value) => field.onChange(value)}
              renderInput={params => (
                <Input
                  {...params}
                  label="Roles"
                  placeholder="Choose roles"
                  error={!!form.formState.errors.roles}
                  helperText={form.formState.errors.roles?.message}
                />
              )}
            />
          )}
        />

        <FormActionButtons onCancel={() => navigate("/users")} isDisabled={form.formState.isSubmitting || isLoading}/>
      </Stack>
    </form>
  );
};
