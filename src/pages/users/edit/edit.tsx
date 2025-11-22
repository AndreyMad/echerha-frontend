import { useEffect } from "react";
import { Stack, Autocomplete } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditUserFormData, editUserSchema } from "@api";
import { useGetUserById, useUserUpdate } from "@hooks";
import { extractErrorMessage } from "@utils";
import { FormActionButtons, Input } from "@components";
import { USER_ROLE } from "@types";
import { useSnackbar } from "notistack";

export const UserEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const updateUser = useUserUpdate();
  const { control, handleSubmit, reset, formState: { errors, isSubmitting, isLoading } } = useForm<EditUserFormData>({
    resolver: zodResolver(editUserSchema),
    defaultValues: { fullName: "", email: "", roles: [] },
  });

  const { data: user } = useGetUserById(id);

  useEffect(() => {
    if (!user) return;
    reset({
      fullName: user.fullName ?? "",
      email: user.email ?? "",
      roles: user.roles ?? [],
    });
  }, [user, reset]);

  const onSubmit = (data: EditUserFormData) => {
    if (!id) return enqueueSnackbar("Missing id", { variant: "error" });
    updateUser
      .mutateAsync({ id, ...data })
      .then(() => navigate("/users"))
      .catch(e => enqueueSnackbar(extractErrorMessage(e), { variant: "error" }));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} margin={"auto"} maxWidth={480}>
        <Controller
          name="fullName"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Full Name" placeholder="Enter full name" error={!!errors.fullName} helperText={errors.fullName?.message} />
          )}
        />
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Email" placeholder="Enter email" type="email" error={!!errors.email} helperText={errors.email?.message} />
          )}
        />
        <Controller
          name="roles"
          control={control}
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
                  error={!!errors.roles}
                  helperText={errors.roles?.message}
                />
              )}
            />
          )}
        />

        <FormActionButtons onCancel={() => navigate("/users")} isDisabled={isSubmitting || isLoading}/>
      </Stack>
    </form>
  );
};
