import {
  Box,
  FormControl,
  FormHelperText,
  TextField, TextFieldProps,
  useTheme,
} from "@mui/material";
import { Error as ErrorIcon } from "@mui/icons-material";
import { forwardRef, memo } from "react";

export const Input = memo(
  forwardRef<HTMLInputElement, TextFieldProps>((props, ref) => {
    const { label, helperText, error, sx = {}, ...rest } = props;
    const theme = useTheme();

    return (
      <FormControl fullWidth error={!!error}>
        {label && (
          <Box
            sx={{
              color: "#808A8F",
              fontSize: "14px",
              marginBottom: "4px",
              textAlign: "start",
            }}
          >
            {label}
          </Box>
        )}

        <TextField
          {...rest}
          ref={ref}
          error={!!error}
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              "& .MuiOutlinedInput-notchedOutline": {
                border: error ? `1px solid ${theme.palette.error.main}` : undefined,
              },
            },
            ...sx,
          }}
        />

        {error && helperText && (
          <FormHelperText
            sx={{ marginLeft: 0, display: "flex", alignItems: "center", gap: "5px" }}
          >
            <ErrorIcon color="error" fontSize="small" />
            {helperText}
          </FormHelperText>
        )}
      </FormControl>
    );
  }),
);
