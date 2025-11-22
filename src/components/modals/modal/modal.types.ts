import { CSSObject, SxProps } from "@mui/material";
import { ReactNode } from "react";

export type ModalType = {
  isOpen: boolean;
  handleClose: () => void;
  children: ReactNode;
  withCloseButton?: boolean;
  sx?: SxProps;
  modalWidth: CSSObject;
};
