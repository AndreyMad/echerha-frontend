import { Box, Typography } from "@mui/material";

import { SimpleModalProps } from "./simple-modal.types";

import { Modal } from "../modal";
import { ActionButton } from "./simple-modal.styled";

export const SimpleModal = ({ isOpen, handleClose, handleSubmit, modalTitle, modalPurpose }: SimpleModalProps) => {
  return (
    <Modal modalWidth={{ maxWidth: "670px" }} isOpen={isOpen} handleClose={handleClose} withCloseButton>
      <Box sx={{ display: "grid", gap: "32px" }}>
        <Typography id="modal-modal-title" variant="h6" component="h2" textAlign="center">
          {modalTitle}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: { xs: "wrap", md: "nowrap" } }}>
          <ActionButton variant="outlined" onClick={handleClose}>
            Close
          </ActionButton>
          <ActionButton variant="outlined" onClick={handleSubmit}>
            Yes, {modalPurpose}
          </ActionButton>
        </Box>
      </Box>
    </Modal>
  );
};
