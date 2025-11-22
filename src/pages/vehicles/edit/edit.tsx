import { useEffect } from "react";
import { Stack, Autocomplete, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditVehicleFormData, editVehicleSchema } from "@api";
import { useGetVehicleById, useVehicleUpdate } from "@hooks";
import { extractErrorMessage } from "@utils";
import { FormActionButtons, Input } from "@components";
import { VehicleStatus } from "@dto";
import { useSnackbar } from "notistack";

export const VehicleEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const updateVehicle = useVehicleUpdate();
  const { control, handleSubmit, reset, formState: { errors, isSubmitting, isLoading } } = useForm<EditVehicleFormData>({
    resolver: zodResolver(editVehicleSchema),
    defaultValues: {
      plateNumber: "",
      positionNumber: "",
      semiTrailerNumber: "",
      timeOnInspection: "",
      eCherhaId: "",
      status: VehicleStatus.WAITING,
    },
  });

  const { data: vehicle } = useGetVehicleById(id);

  useEffect(() => {
    if (!vehicle) return;
    reset({
      plateNumber: vehicle.plateNumber ?? "",
      positionNumber: vehicle.positionNumber ?? "",
      semiTrailerNumber: vehicle.semiTrailerNumber ?? "",
      timeOnInspection: vehicle.timeOnInspection ?? "",
      eCherhaId: vehicle.eCherhaId ?? "",
      confirmedAt: vehicle.confirmedAt ? new Date(vehicle.confirmedAt).toISOString().slice(0, 16) : undefined,
      estimatedTime: vehicle.estimatedTime ? new Date(vehicle.estimatedTime).toISOString().slice(0, 16) : undefined,
      canceledAt: vehicle.canceledAt ? new Date(vehicle.canceledAt).toISOString().slice(0, 16) : undefined,
      status: vehicle.status ?? VehicleStatus.WAITING,
    });
  }, [vehicle, reset]);

  const onSubmit = (data: EditVehicleFormData) => {
    if (!id) return enqueueSnackbar("Відсутній ID", { variant: "error" });
    updateVehicle
      .mutateAsync({ id, ...data })
      .then(() => {
        enqueueSnackbar("Автомобіль оновлено", { variant: "success" });
        navigate("/vehicles");
      })
      .catch(e => enqueueSnackbar(extractErrorMessage(e), { variant: "error" }));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} margin={"auto"} maxWidth={600}>
        <Controller
          name="plateNumber"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Номер авто" placeholder="Введіть номер авто" error={!!errors.plateNumber} helperText={errors.plateNumber?.message} />
          )}
        />
        <Controller
          name="positionNumber"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Позиція" placeholder="Введіть позицію" error={!!errors.positionNumber} helperText={errors.positionNumber?.message} />
          )}
        />
        <Controller
          name="semiTrailerNumber"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Номер причепа" placeholder="Введіть номер причепа" error={!!errors.semiTrailerNumber} helperText={errors.semiTrailerNumber?.message} />
          )}
        />
        <Controller
          name="timeOnInspection"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Час на перевірці" placeholder="Введіть час на перевірці" error={!!errors.timeOnInspection} helperText={errors.timeOnInspection?.message} />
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
          name="confirmedAt"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Підтверджено"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              error={!!errors.confirmedAt}
              helperText={errors.confirmedAt?.message}
            />
          )}
        />
        <Controller
          name="estimatedTime"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Очікуваний час"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              error={!!errors.estimatedTime}
              helperText={errors.estimatedTime?.message}
            />
          )}
        />
        <Controller
          name="canceledAt"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Скасовано"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              error={!!errors.canceledAt}
              helperText={errors.canceledAt?.message}
            />
          )}
        />
        <Controller
          name="status"
          control={control}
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
                  error={!!errors.status}
                  helperText={errors.status?.message}
                />
              )}
            />
          )}
        />

        <FormActionButtons onCancel={() => navigate("/vehicles")} isDisabled={isSubmitting || isLoading}/>
      </Stack>
    </form>
  );
};


