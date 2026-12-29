import { Box, ButtonBase, Typography } from "@mui/material";
import type { CardInfo } from "../helpers/cardHelper";
import { colors } from "../theme";
import Suit, { SuitName } from "./Suit";

interface CardPickerProps<T> {
  title: string;
  /** Decoration in the corners, to tell the two decks apart. */
  suit: SuitName;
  cards: CardInfo<T>[];
  selected?: T;
  onSelect: (value: T) => void;
}

/** A hand of three playing cards; the chosen one is pulled up. */
const CardPicker = <T extends string>({
  title,
  suit,
  cards,
  selected,
  onSelect,
}: CardPickerProps<T>) => {
  const corner = {
    position: "absolute",
    color: suit === "mood" ? colors.red : colors.felt,
  } as const;

  return (
    <Box role="group" aria-label={title} mb={2}>
      <Typography variant="subtitle1" component="h3" mb={1}>
        {title}
      </Typography>
      <Box
        sx={{
          display: "grid",
          // Capped, so the cards stay upright rectangles on wide screens too.
          gridTemplateColumns: "repeat(3, minmax(0, 140px))",
          justifyContent: "center",
          gap: 1,
        }}
      >
        {cards.map((card) => {
          const isSelected = card.value === selected;
          return (
            <ButtonBase
              key={card.value}
              aria-pressed={isSelected}
              onClick={() => onSelect(card.value)}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                aspectRatio: "5 / 8",
                alignSelf: "stretch",
                minWidth: 0,
                px: 0.5,
                pt: 2,
                pb: 1,
                backgroundColor: colors.ivory,
                color: colors.ink,
                border: "3px solid",
                borderColor: isSelected ? colors.brass : colors.ivory,
                borderRadius: "12px",
                transform: isSelected ? "translateY(-6px)" : "none",
                boxShadow: isSelected
                  ? "0 0 14px rgb(242 193 78 / 80%)"
                  : "0 3px 8px rgb(0 0 0 / 50%)",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&.Mui-focusVisible": { outline: "3px solid white" },
              }}
            >
              <Box component="span" aria-hidden sx={{ ...corner, top: 6, left: 6 }}>
                <Suit suit={suit} size={14} />
              </Box>
              <Box component="span" aria-hidden sx={{ ...corner, top: 6, right: 6 }}>
                <Suit suit={suit} size={14} />
              </Box>
              <Box
                component="img"
                src={card.icon}
                alt=""
                sx={{
                  width: "100%",
                  height: { xs: 52, sm: 96 },
                  objectFit: "contain",
                  mixBlendMode: "multiply",
                }}
              />
              <Typography variant="subtitle2" component="span">
                {card.label}
              </Typography>
              <Typography
                component="span"
                sx={{ fontSize: "0.8125rem", lineHeight: 1.3, opacity: 0.75 }}
              >
                {card.description}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
};

export default CardPicker;
