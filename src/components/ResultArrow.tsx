import React from "react";
import { Box } from "@mui/material";
import redIcon from "../assets/results/red.png";
import yellowIcon from "../assets/results/yellow.png";
import greenIcon from "../assets/results/green.png";
import type { Future, Mood } from "../game/types";
import { useI18n } from "../i18n";

const icons: Record<Mood, string> = {
  happy: greenIcon,
  neutral: yellowIcon,
  sad: redIcon,
};

const rotations: Record<Future, number> = { up: -45, neutral: 0, down: 45 };

/** A topic's result: the color is the mood, the direction is the future. */
const ResultArrow: React.FC<{ mood: Mood; future: Future; size?: number }> = ({
  mood,
  future,
  size = 28,
}) => {
  const { t } = useI18n();

  return (
    <Box
      component="img"
      src={icons[mood]}
      alt={t.report.arrow(
        t.cards.mood[mood].label,
        t.cards.future[future].label
      )}
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        transform: `rotate(${rotations[future]}deg)`,
      }}
    />
  );
};

export default ResultArrow;
