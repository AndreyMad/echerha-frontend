export const extractErrorMessage = (err: unknown): string => {
  if (!err) return "Unknown error";

  const axiosLike = err as { response?: { data?: unknown } };
  const data = axiosLike?.response?.data as
    | { message?: string | string[]; response?: { detail?: string } }
    | undefined;

  if (data) {
    if (typeof data.response?.detail === "string") return data.response.detail;
    if (Array.isArray(data.message)) return data.message.join(", ");
    if (typeof data.message === "string") return data.message;
  }

  if (err instanceof Error) return err.message;

  return String(err);
};
