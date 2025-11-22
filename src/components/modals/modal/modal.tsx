import { Modal as MuiModal } from "@mui/material";

import { BoxStyled, CloseButtonWrapper } from "./modal.styled";
import { ModalType } from "./modal.types";
import { CrossIcon } from "@assets/crossIcon.tsx";

export const Modal = ({ isOpen, handleClose, withCloseButton, children, sx, modalWidth }: ModalType) => {
  return (
    <MuiModal
      open={isOpen}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      sx={{ ...sx, margin: { xs: "15px", md: "0" } }}
    >
      <BoxStyled sx={{ ...modalWidth }}>
        {withCloseButton && (
          <CloseButtonWrapper onClick={handleClose}>
            <CrossIcon />
          </CloseButtonWrapper>
        )}
        {children}
      </BoxStyled>
    </MuiModal>
  );
};
