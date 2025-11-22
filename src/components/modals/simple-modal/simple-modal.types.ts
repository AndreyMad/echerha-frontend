export type SimpleModalProps = {
  isOpen: boolean;
  handleClose: () => void;
  handleSubmit: () => void;
  modalTitle: string;
  modalPurpose: string;
};
