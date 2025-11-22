import { Box, styled } from "@mui/material";

export const BoxStyled = styled(Box)({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  boxShadow: "8px 8px 18px -10px #00E340",
  minHeight: 180,
  maxHeight: "800px",
  overflowY: "auto",
  padding: "40px",
  background: "#131A1D",
  borderRadius: "8px",
});

export const CloseButtonWrapper = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  top: "32px",
  right: "32px",
  width: "25px",
  height: "25px",
  cursor: "pointer",
});
