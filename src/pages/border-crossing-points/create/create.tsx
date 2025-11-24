import { Stack } from "@mui/material";
import { useNavigate } from "react-router";
import { useBorderCrossingPointCreate } from "@hooks";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useSnackbar } from "notistack";
import { CreateBorderCrossingPointFormData, createBorderCrossingPointSchema } from "@api";
import { extractErrorMessage } from "@utils";
import { FormActionButtons, Input } from "@components";
import { Checkbox, FormControlLabel } from "@mui/material";

export const BorderCrossingPointCreate = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const createBorderCrossingPoint = useBorderCrossingPointCreate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CreateBorderCrossingPointFormData>({
    resolver: zodResolver(createBorderCrossingPointSchema),
    defaultValues: {
      country: "",
      eCherhaId: "",
      name: "",
      activeQueuesCount: undefined,
      waitTime: undefined,
      isActive: true,
    },
  });

  const onSubmit = (data: CreateBorderCrossingPointFormData) => {
    setIsLoading(true);

    createBorderCrossingPoint
      .mutateAsync(data)
      .then(() => {
        enqueueSnackbar("Пункт пропуску створено", { variant: "success" });
        navigate("/border-crossing-points");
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
          name="name"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Назва"
              placeholder="Введіть назву пункту пропуску"
              error={!!form.formState.errors.name}
              helperText={form.formState.errors.name?.message}
            />
          )}
        />
        <Controller
          name="country"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Країна"
              placeholder="Введіть країну"
              error={!!form.formState.errors.country}
              helperText={form.formState.errors.country?.message}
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
          name="activeQueuesCount"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Кількість активних черг"
              placeholder="Введіть кількість активних черг"
              type="number"
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
              error={!!form.formState.errors.activeQueuesCount}
              helperText={form.formState.errors.activeQueuesCount?.message}
            />
          )}
        />
        <Controller
          name="waitTime"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              label="Час очікування (хвилини)"
              placeholder="Введіть час очікування в хвилинах"
              type="number"
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
              error={!!form.formState.errors.waitTime}
              helperText={form.formState.errors.waitTime?.message}
            />
          )}
        />
        <Controller
          name="isActive"
          control={form.control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Checkbox
                  checked={field.value ?? true}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              }
              label="Активний"
            />
          )}
        />

        <FormActionButtons onCancel={() => navigate("/border-crossing-points")} isDisabled={form.formState.isSubmitting || isLoading}/>
      </Stack>
    </form>
  );
};

