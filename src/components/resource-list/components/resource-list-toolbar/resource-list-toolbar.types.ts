import { ReactNode } from "react";

export type ResourceListToolbarProps = {
  resourceName: string;
  resourceApi: string;
  toolbarActions?: ReactNode;
  hideCreateButton?: boolean;
};
