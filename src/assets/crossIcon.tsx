import { SvgIcon } from "@mui/material";

export const CrossIcon = () => {
  return (
    <SvgIcon sx={{ width: 14, height: 14 }}>
      <svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 0.5L1 12.5" stroke="#FF5252" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 0.5L13 12.5" stroke="#FF5252" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </SvgIcon>
  );
};
