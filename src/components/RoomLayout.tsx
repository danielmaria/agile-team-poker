import React from "react";
import { Box } from "@mui/material";
import { colors } from "../theme";

interface RoomLayoutProps {
  /** Floats near the top right corner. */
  menu: React.ReactNode;
  /** The bar with the player's actions, within reach of the thumb. */
  dock: React.ReactNode;
  children: React.ReactNode;
}

/** The card room: the table, and the actions below it or beside it. */
const RoomLayout: React.FC<RoomLayoutProps> = ({ menu, dock, children }) => (
  <Box
    sx={{
      position: "relative",
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      height: "100dvh",
      background: `radial-gradient(ellipse at top, #17412f, ${colors.feltDark} 70%)`,
    }}
  >
    <Box sx={{ position: "absolute", top: 16, right: 12, zIndex: 2 }}>
      {menu}
    </Box>

    <Box
      component="main"
      sx={{ flexGrow: 1, overflowY: "auto", minWidth: 0, minHeight: 0 }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100%",
          boxSizing: "border-box",
          maxWidth: 1000,
          mx: "auto",
          p: { xs: 0.75, sm: 3 },
        }}
      >
        {children}
      </Box>
    </Box>

    {/* Below the table on phones, beside it on wide screens. */}
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: { md: 360 },
        flexShrink: 0,
        boxSizing: "border-box",
        overflowY: { md: "auto" },
        backgroundColor: colors.panel,
        borderTop: { xs: `2px solid ${colors.wood}`, md: "none" },
        borderLeft: { md: `2px solid ${colors.wood}` },
        px: 2,
        pt: 1.5,
        pb: "calc(12px + env(safe-area-inset-bottom))",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 608, mx: "auto" }}>{dock}</Box>
    </Box>
  </Box>
);

/** A row of buttons in the dock. */
export const DockActions: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 1,
      minHeight: 48,
    }}
  >
    {children}
  </Box>
);

export default RoomLayout;
