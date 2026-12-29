import React from "react";
import { Box } from "@mui/material";

/** The game's two suits, one for each card a player plays. */
export type SuitName = "mood" | "future";

const PATHS: Record<SuitName, string> = {
  // A face: how the topic feels today. The eyes and smile are cut out.
  mood: "M12 1a11 11 0 1 0 0 22a11 11 0 1 0 0-22ZM8.3 7.2a1.9 1.9 0 1 1 0 3.8a1.9 1.9 0 1 1 0-3.8ZM15.7 7.2a1.9 1.9 0 1 1 0 3.8a1.9 1.9 0 1 1 0-3.8ZM6 13.800h12c-.6 3.3-3 5.400-6 5.400s-5.400-2.100-6-5.400Z",
  // An arrow: where the topic is heading.
  future: "M12 1L22.500 12.500H16V23H8V12.500H1.500Z",
};

interface SuitProps {
  suit: SuitName;
  /** Width and height; follows the font size by default. */
  size?: number | string;
}

/** Drawn in the current text color. Decoration only. */
const Suit: React.FC<SuitProps> = ({ suit, size = "1em" }) => (
  <Box
    component="svg"
    viewBox="0 0 24 24"
    aria-hidden
    sx={{ width: size, height: size, display: "block", fill: "currentColor" }}
  >
    <path fillRule="evenodd" d={PATHS[suit]} />
  </Box>
);

export default Suit;
