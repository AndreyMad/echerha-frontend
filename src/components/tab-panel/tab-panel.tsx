import { ReactNode } from "react";
import { Box } from "@mui/material";

export const TabPanel = ({ children, value, index }: { children: ReactNode; value: number | string; index: number | string }) => {
  return value === index ? <Box sx={{ mt: 2 }}>{children}</Box> : null;
};
