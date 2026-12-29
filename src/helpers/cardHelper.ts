import happyIcon from "../assets/cards/emotion-happy.png";
import neutralIcon from "../assets/cards/emotion-neutral.png";
import sadIcon from "../assets/cards/emotion-sad.png";
import upIcon from "../assets/cards/up.png";
import downIcon from "../assets/cards/down.png";
import neutralFutureIcon from "../assets/cards/neutral.png";
import type { Future, Mood } from "../game/types";
import { useI18n } from "../i18n";

export interface CardInfo<T> {
  value: T;
  icon: string;
  label: string;
  description: string;
}

const moodIcons: Record<Mood, string> = {
  happy: happyIcon,
  neutral: neutralIcon,
  sad: sadIcon,
};

const futureIcons: Record<Future, string> = {
  up: upIcon,
  neutral: neutralFutureIcon,
  down: downIcon,
};

/** The two decks, worded in the current language. */
export const useCards = () => {
  const { t } = useI18n();

  const getMoodCard = (value: Mood): CardInfo<Mood> => ({
    value,
    icon: moodIcons[value],
    ...t.cards.mood[value],
  });
  const getFutureCard = (value: Future): CardInfo<Future> => ({
    value,
    icon: futureIcons[value],
    ...t.cards.future[value],
  });

  return {
    getMoodCard,
    getFutureCard,
    moodCards: (["happy", "neutral", "sad"] as const).map(getMoodCard),
    futureCards: (["up", "neutral", "down"] as const).map(getFutureCard),
  };
};
