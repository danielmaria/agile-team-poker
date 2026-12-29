import type { Messages } from "../i18n/en";
import type { SubjectReport } from "./report";
import type { Player, Vote } from "./types";

/** The practice table: you, and three teammates who follow a script. */
export const YOU: Player = { uid: "you", name: "You", avatar: "avatar1" };

export const teammates: Player[] = [
  { uid: "ana", name: "Ana", avatar: "avatar2" },
  { uid: "bruno", name: "Bruno", avatar: "avatar5" },
  { uid: "carla", name: "Carla", avatar: "avatar7" },
];

/** One entry per round, in the order of `teammates`. */
const script: Vote[][] = [
  // Mostly good news, with one person who disagrees.
  [
    { mood: "happy", future: "up" },
    { mood: "happy", future: "neutral" },
    { mood: "sad", future: "down" },
  ],
  // A problem, so that the warning shows up whatever you play.
  [
    { mood: "neutral", future: "down" },
    { mood: "sad", future: "down" },
    { mood: "sad", future: "neutral" },
  ],
  // Fine today, but nobody is sure about tomorrow.
  [
    { mood: "happy", future: "neutral" },
    { mood: "neutral", future: "up" },
    { mood: "happy", future: "neutral" },
  ],
];

/** The cards the teammates play in the round with this index, from zero. */
export const teammateVotes = (roundIndex: number): Vote[] =>
  script[roundIndex % script.length];

const tally = <T extends string>(
  percentages: Record<T, number>,
  total: number,
  label: (value: T) => string
) =>
  (Object.keys(percentages) as T[])
    .filter((value) => percentages[value] > 0)
    .map(
      (value) =>
        `${Math.round((percentages[value] * total) / 100)} ${label(value)}`
    )
    .join(", ");

const isTie = (percentages: Record<string, number>) => {
  const values = Object.values(percentages);
  return values.filter((value) => value === Math.max(...values)).length > 1;
};

/** Puts the result of a round into words. */
export const explainResult = (report: SubjectReport, t: Messages) => {
  const total = Object.keys(report.votes).length;
  const { topMood, topFuture, moodPercentages, futurePercentages } = report;

  const mood = t.explain.today(
    tally(moodPercentages, total, (value) => t.cards.mood[value].label),
    isTie(moodPercentages),
    t.explain.colors[topMood],
    t.cards.mood[topMood].label
  );

  const future = t.explain.heading(
    tally(futurePercentages, total, (value) => t.cards.future[value].label),
    isTie(futurePercentages),
    t.explain.directions[topFuture],
    t.cards.future[topFuture].label
  );

  const verdict = !report.needsAttention
    ? t.explain.noWarning
    : topFuture === "down"
    ? t.explain.worse
    : t.explain.unclear;

  return { mood, future, verdict };
};
