import { enqueueSnackbar } from "notistack";

export const copy = (value: string) => {
  navigator.clipboard.writeText(value).then(() => {
    enqueueSnackbar("Copied", { variant: "success" });
  });
};
