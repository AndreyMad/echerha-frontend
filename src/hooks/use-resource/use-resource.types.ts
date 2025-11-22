import { BaseDto, PaginatedResponse } from "@types";
import { UseMutationResult, UseQueryResult } from "@tanstack/react-query";

export type UseResourceProps<T extends BaseDto, Params = undefined> = {
  resourceName: string;
  useListQuery: (params: Params) => UseQueryResult<T[], Error>;
  useDeleteMutation?: () => { mutateAsync: (id: string) => Promise<unknown> };
};

export type UseResourcePaginatedProps<T extends BaseDto, Params = undefined> = {
  useListQueryPaginated: (params: Params) => UseQueryResult<PaginatedResponse<T>, Error>;
  useDeleteMutation: () => UseMutationResult<void, Error, string, unknown>;
  resourceName: string;
  storageKey?: string;
};
