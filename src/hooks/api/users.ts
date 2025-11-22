import { getUserById, getUsersList, createUser, updateUser, deleteUser, UsersListParams } from "@api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@utils";
import { BaseDto } from "@types";

export const useUsersList = (params: UsersListParams) => {
  return useQuery({ queryKey: [QUERY_KEYS.USERS.LIST, params], queryFn: () => getUsersList(params) });
};

export const useGetUserById = (id?: string) =>
  useQuery({
    queryKey: [QUERY_KEYS.USERS.ITEM],
    queryFn: () => getUserById(id),
    enabled: !!id,
  });

export const useUserCreate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.USERS.CREATE],
    mutationFn: createUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.USERS.LIST] });
    },
  });
};
export const useUserUpdate = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.USERS.UPDATE],
    mutationFn: ({ id, ...payload }: BaseDto & Parameters<typeof updateUser>[1]) => updateUser(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.USERS.LIST] });
    },
  });
};

export const useUserDelete = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: [QUERY_KEYS.USERS.DELETE],
    mutationFn: deleteUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [QUERY_KEYS.USERS.LIST] });
    },
  });
};
