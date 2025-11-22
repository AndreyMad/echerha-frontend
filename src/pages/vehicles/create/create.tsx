import { Stack, Autocomplete, TextField } from "@mui/material";
import { useNavigate } from "react-router";
import { useVehicleCreate } from "@hooks";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useSnackbar } from "notistack";
import { CreateVehicleFormData, createVehicleSchema } from "@api";
import { extractErrorMessage } from "@utils";
import { FormActionButtons, Input } from "@components";
import { VehicleStatus } from "@dto";

export const VehicleCreate = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const createVehicle = useVehicleCreate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CreateVehicleFormData>({
    resolver: zodResolver(createVehicleSchema),
    defaultValues: {
      plateNumber: "",
      positionNumber: "",
      semiTrailerNumber: "",
      timeOnInspection: "",
      eCherhaId: "",
      confirmedAt: new Date(),
      estimatedTime: new Date(),
      canceledAt: new Date(),
      status: VehicleStatus.WAITING,
    },
  });

  const onSubmit = (data: CreateVehicleFormData) => {
    setIsLoading(true);

    createVehicle
      .mutateAsync(data)
      .then(() => {
        enqueueSnackbar("Автомобіль створено", { variant: "success" });
        navigate("/vehicles");
      })
      .catch((e) => {
        const message = extractErrorMessage(e);
        enqueueSnackbar(message, { variant: "error" });
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} autoComplete="off">
      <Stack spacing={2} margin={"auto"} maxWidth={600}>
        <Controller
          name="plateNumber"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Номер авто"
              placeholder="Введіть номер авто"
              error={!!form.formState.errors.plateNumber}
              helperText={form.formState.errors.plateNumber?.message}
            />
          )}
        />
        <Controller
          name="positionNumber"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Позиція"
              placeholder="Введіть позицію"
              error={!!form.formState.errors.positionNumber}
              helperText={form.formState.errors.positionNumber?.message}
            />
          )}
        />
        <Controller
          name="semiTrailerNumber"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Номер причепа"
              placeholder="Введіть номер причепа"
              error={!!form.formState.errors.semiTrailerNumber}
              helperText={form.formState.errors.semiTrailerNumber?.message}
            />
          )}
        />
        <Controller
          name="timeOnInspection"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Час на перевірці"
              placeholder="Введіть час на перевірці"
              error={!!form.formState.errors.timeOnInspection}
              helperText={form.formState.errors.timeOnInspection?.message}
            />
          )}
        />
        <Controller
          name="eCherhaId"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="ID eCherha"
              placeholder="Введіть ID eCherha"
              error={!!form.formState.errors.eCherhaId}
              helperText={form.formState.errors.eCherhaId?.message}
            />
          )}
        />
        <Controller
          name="confirmedAt"
          control={form.control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Підтверджено"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              error={!!form.formState.errors.confirmedAt}
              helperText={form.formState.errors.confirmedAt?.message}
            />
          )}
        />
        <Controller
          name="estimatedTime"
          control={form.control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Очікуваний час"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              error={!!form.formState.errors.estimatedTime}
              helperText={form.formState.errors.estimatedTime?.message}
            />
          )}
        />
        <Controller
          name="canceledAt"
          control={form.control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Скасовано"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              error={!!form.formState.errors.canceledAt}
              helperText={form.formState.errors.canceledAt?.message}
            />
          )}
        />
        <Controller
          name="status"
          control={form.control}
          render={({ field }) => (
            <Autocomplete
              options={Object.values(VehicleStatus)}
              value={field.value}
              onChange={(_e, value) => field.onChange(value)}
              renderInput={(params) => (
                <Input
                  {...params}
                  label="Статус"
                  placeholder="Виберіть статус"
                  error={!!form.formState.errors.status}
                  helperText={form.formState.errors.status?.message}
                />
              )}
            />
          )}
        />

        <FormActionButtons onCancel={() => navigate("/vehicles")} isDisabled={form.formState.isSubmitting || isLoading}/>
      </Stack>
    </form>
  );
};


