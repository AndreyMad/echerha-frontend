import { useEffect } from "react";
import { Stack } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditBorderCrossingPointFormData, editBorderCrossingPointSchema } from "@api";
import { useGetBorderCrossingPointById, useBorderCrossingPointUpdate } from "@hooks";
import { extractErrorMessage } from "@utils";
import { FormActionButtons, Input } from "@components";
import { Checkbox, FormControlLabel } from "@mui/material";
import { useSnackbar } from "notistack";

export const BorderCrossingPointEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const updateBorderCrossingPoint = useBorderCrossingPointUpdate();
  const { control, handleSubmit, reset, formState: { errors, isSubmitting, isLoading } } = useForm<EditBorderCrossingPointFormData>({
    resolver: zodResolver(editBorderCrossingPointSchema),
    defaultValues: {
      country: "",
      eCherhaId: "",
      name: "",
      activeQueuesCount: undefined,
      waitTime: undefined,
      isActive: true,
    },
  });

  const { data: point } = useGetBorderCrossingPointById(id);

  useEffect(() => {
    if (!point) return;
    reset({
      country: point.country ?? "",
      eCherhaId: point.eCherhaId ?? "",
      name: point.name ?? "",
      activeQueuesCount: point.activeQueuesCount ?? undefined,
      waitTime: point.waitTime ?? undefined,
      isActive: point.isActive ?? true,
    });
  }, [point, reset]);

  const onSubmit = (data: EditBorderCrossingPointFormData) => {
    if (!id) return enqueueSnackbar("Відсутній ID", { variant: "error" });
    updateBorderCrossingPoint
      .mutateAsync({ id, ...data })
      .then(() => {
        enqueueSnackbar("Пункт пропуску оновлено", { variant: "success" });
        navigate("/border-crossing-points");
      })
      .catch(e => enqueueSnackbar(extractErrorMessage(e), { variant: "error" }));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} margin={"auto"} maxWidth={600}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Назва" placeholder="Введіть назву пункту пропуску" error={!!errors.name} helperText={errors.name?.message} />
          )}
        />
        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Країна" placeholder="Введіть країну" error={!!errors.country} helperText={errors.country?.message} />
          )}
        />
        <Controller
          name="eCherhaId"
          control={control}
          render={({ field }) => (
            <Input {...field} label="ID eCherha" placeholder="Введіть ID eCherha" error={!!errors.eCherhaId} helperText={errors.eCherhaId?.message} />
          )}
        />
        <Controller
          name="activeQueuesCount"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="Кількість активних черг"
              placeholder="Введіть кількість активних черг"
              type="number"
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
              error={!!errors.activeQueuesCount}
              helperText={errors.activeQueuesCount?.message}
            />
          )}
        />
        <Controller
          name="waitTime"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              label="Час очікування (хвилини)"
              placeholder="Введіть час очікування в хвилинах"
              type="number"
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
              error={!!errors.waitTime}
              helperText={errors.waitTime?.message}
            />
          )}
        />
        <Controller
          name="isActive"
          control={control}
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

        <FormActionButtons onCancel={() => navigate("/border-crossing-points")} isDisabled={isSubmitting || isLoading}/>
      </Stack>
    </form>
  );
};

