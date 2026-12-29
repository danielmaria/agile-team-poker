import React from "react";
import { Box, Drawer, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useI18n } from "../i18n";

interface BottomSheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  /** Stays visible below the scrolling content. */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/** Panel that slides up from the bottom, within reach of the thumb. */
const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  title,
  onClose,
  footer,
  children,
}) => {
  const { t } = useI18n();

  return (
  <Drawer
    anchor="bottom"
    open={open}
    onClose={onClose}
    PaperProps={{
      role: "dialog",
      "aria-modal": true,
      "aria-label": title,
      sx: {
        width: "100%",
        maxWidth: 640,
        maxHeight: "92dvh",
        mx: "auto",
        borderRadius: "20px 20px 0 0",
        borderTop: "4px solid",
        borderColor: "primary.main",
      },
    }}
  >
    <Box display="flex" alignItems="center" pl={2} pr={1} pt={1}>
      <Typography variant="h6" component="h2" sx={{ flexGrow: 1 }}>
        {title}
      </Typography>
      <IconButton aria-label={t.common.close} onClick={onClose} size="large">
        <CloseIcon />
      </IconButton>
    </Box>
    <Box
      sx={{
        overflowY: "auto",
        px: 2,
        pb: footer ? 1 : "calc(16px + env(safe-area-inset-bottom))",
      }}
    >
      {children}
    </Box>
    {footer && (
      <Box
        sx={{
          px: 2,
          pt: 1,
          pb: "calc(16px + env(safe-area-inset-bottom))",
        }}
      >
        {footer}
      </Box>
    )}
  </Drawer>
  );
};

export default BottomSheet;
