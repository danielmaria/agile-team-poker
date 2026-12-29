import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useCards } from "../helpers/cardHelper";
import { colors } from "../theme";
import PlayingCard from "./PlayingCard";
import ResultArrow from "./ResultArrow";
import { useI18n } from "../i18n";

const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Box display="flex" justifyContent="center" alignItems="center" gap={1}>
    {children}
  </Box>
);

const CardMeanings: React.FC = () => {
  const { moodCards, futureCards } = useCards();

  return (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
      {[...moodCards, ...futureCards].map((card) => (
        <Box
          component="li"
          key={card.icon}
          sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}
        >
          <PlayingCard face={card} hideLabel width={36} />
          <Typography variant="body2">
            <strong>{card.label}:</strong> {card.description}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

const Cover: React.FC = () => (
  <Row>
    <PlayingCard width={48} />
    <PlayingCard width={48} />
    <PlayingCard width={48} />
  </Row>
);

const Reveal: React.FC = () => {
  const { moodCards } = useCards();

  return (
    <Row>
      <PlayingCard width={48} />
      <Typography aria-hidden variant="h5">
        →
      </Typography>
      <PlayingCard face={moodCards[0]} width={48} />
    </Row>
  );
};

/** What is drawn above the text of each page, in the order of `help.pages`. */
const pictures: React.ReactNode[] = [
  <Cover />,
  null,
  <Reveal />,
  <Row>
    <ResultArrow mood="happy" future="up" size={40} />
    <ResultArrow mood="neutral" future="neutral" size={40} />
    <ResultArrow mood="sad" future="down" size={40} />
  </Row>,
];
/** The page that also explains each card. */
const CARDS_PAGE = 1;

/** The rules, one ivory page at a time. */
const HowToPlay: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const theme = useTheme();
  const isPhone = useMediaQuery(theme.breakpoints.down("sm"));
  const pages = t.help.pages;
  const page = pages[index];
  const isLast = index === pages.length - 1;

  return (
    <Dialog open onClose={onClose} fullScreen={isPhone} fullWidth maxWidth="xs">
      <DialogTitle>{t.menu.help}</DialogTitle>
      <DialogContent>
        <Box
          // A new page starts at its top.
          key={index}
          sx={{
            backgroundColor: colors.ivory,
            color: colors.ink,
            borderRadius: "14px",
            p: 2,
            minHeight: "100%",
            boxSizing: "border-box",
          }}
        >
          <Typography variant="h6" component="h3" textAlign="center" mb={1.5}>
            {page.title}
          </Typography>
          {pictures[index] && <Box mb={2}>{pictures[index]}</Box>}
          {page.text.map((paragraph) => (
            <Typography key={paragraph} variant="body2" mb={1}>
              {paragraph}
            </Typography>
          ))}
          {index === CARDS_PAGE && <CardMeanings />}
        </Box>
      </DialogContent>
      <Box display="flex" justifyContent="center" gap={1} aria-hidden>
        {pages.map((each, i) => (
          <Box
            key={each.title}
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor:
                i === index ? colors.brass : "rgb(255 255 255 / 30%)",
            }}
          />
        ))}
      </Box>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} sx={{ minHeight: 44, mr: "auto" }}>
          {t.common.close}
        </Button>
        {index > 0 && (
          <Button onClick={() => setIndex(index - 1)} sx={{ minHeight: 44 }}>
            {t.common.back}
          </Button>
        )}
        <Button
          variant="contained"
          onClick={isLast ? onClose : () => setIndex(index + 1)}
          sx={{ minHeight: 44 }}
        >
          {isLast ? t.help.done : t.help.next}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default HowToPlay;
