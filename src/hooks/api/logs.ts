import { useQuery } from "@tanstack/react-query";
import { getLogsList, LogsListParams } from "@api";
import { QUERY_KEYS } from "@utils";

export const useLogsList = (params: LogsListParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.LOGS.LIST, params],
    queryFn: () => getLogsList(params),
  });
};


