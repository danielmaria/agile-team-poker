import React from "react";
import { Box, Typography } from "@mui/material";
import { colors } from "../theme";
import Suit from "./Suit";

interface PlayingCardProps {
  /** The card's face. Without it the card lies face down, or is an empty spot. */
  face?: { icon: string; label: string };
  /** Only an outline: nothing has been played here yet. */
  empty?: boolean;
  /** For small cards with no room for the label; it stays as the image's name. */
  hideLabel?: boolean;
  width?: number;
}

const PlayingCard: React.FC<PlayingCardProps> = ({
  face,
  empty,
  hideLabel,
  width = 40,
}) => {
  const size = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width,
    height: Math.round(width * 1.4),
    boxSizing: "border-box",
    borderRadius: "6px",
  } as const;

  if (empty) {
    return (
      <Box
        aria-hidden
        sx={{ ...size, border: "1px dashed rgb(255 255 255 / 40%)" }}
      />
    );
  }

  if (!face) {
    return (
      <Box
        aria-hidden
        sx={{
          ...size,
          color: colors.brass,
          fontSize: width * 0.36,
          gap: "2px",
          border: `3px solid ${colors.ivory}`,
          background:
            "repeating-linear-gradient(45deg, #7c1f2a 0 4px, #94303a 4px 8px)",
          boxShadow: "0 2px 4px rgb(0 0 0 / 45%)",
          animation: "card-deal 0.35s ease-out",
        }}
      >
        <Suit suit="mood" />
        <Suit suit="future" />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        ...size,
        backgroundColor: colors.ivory,
        color: colors.ink,
        boxShadow: "0 2px 4px rgb(0 0 0 / 45%)",
        animation: "card-flip 0.4s ease-out",
      }}
    >
      <Box
        component="img"
        src={face.icon}
        alt={hideLabel ? face.label : ""}
        sx={{
          width: "90%",
          height: "62%",
          objectFit: "contain",
          // Drops the icon's white background onto the card stock.
          mixBlendMode: "multiply",
        }}
      />
      {!hideLabel && (
        <Typography
          component="span"
          sx={{ fontSize: "0.625rem", fontWeight: 700, lineHeight: 1.2 }}
        >
          {face.label}
        </Typography>
      )}
    </Box>
  );
};

export default PlayingCard;
