export type ActionsColumnParams = {
  resourceName: string;
  navigate: (path: string) => void;
  onDeleteRequest: (id: string) => void;
};
