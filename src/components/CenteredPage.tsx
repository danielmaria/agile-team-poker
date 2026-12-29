import React from "react";
import { Box } from "@mui/material";
import { colors } from "../theme";
import PlayerMenu from "./PlayerMenu";

interface CenteredPageProps {
  /** Replaces the menu of a visitor who hasn't logged in. */
  menu?: React.ReactNode;
  children: React.ReactNode;
}

/** A table edge around the page: full width on phones, a panel on desktop. */
const CenteredPage: React.FC<CenteredPageProps> = ({
  menu = <PlayerMenu />,
  children,
}) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: { xs: "flex-start", sm: "center" },
      minHeight: "100dvh",
      boxSizing: "border-box",
      px: 2,
      pt: { xs: 8, sm: 8 },
      pb: 3,
      background: `radial-gradient(ellipse at top, #1d7a52, ${colors.felt} 40%, ${colors.feltDark})`,
    }}
  >
    <Box sx={{ position: "absolute", top: 16, right: 12 }}>{menu}</Box>
    <Box
      component="main"
      sx={{
        width: "100%",
        maxWidth: 360,
        height: "fit-content",
        textAlign: "center",
        boxSizing: { sm: "content-box" },
        p: { xs: 0, sm: 3 },
        backgroundColor: { sm: colors.panel },
        border: { xs: "none", sm: `8px solid ${colors.wood}` },
        boxShadow: {
          sm: "0 0 0 2px rgb(242 193 78 / 55%), 0 16px 40px rgb(0 0 0 / 55%)",
        },
        borderRadius: { sm: "28px" },
      }}
    >
      {children}
    </Box>
  </Box>
);

export default CenteredPage;
