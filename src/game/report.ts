import type { Future, Mood, Votes } from "./types";

export interface ClosedRound {
  subjectId: number;
  votes: Votes;
}

export interface SubjectReport {
  subjectId: number;
  votes: Votes;
  moodPercentages: Record<Mood, number>;
  futurePercentages: Record<Future, number>;
  topMood: Mood;
  topFuture: Future;
  needsAttention: boolean;
}

/** Most common option; on a tie, the one listed last wins. */
const mostCommon = <T extends string>(options: T[], counts: Record<T, number>) =>
  options.reduce((best, option) =>
    counts[best] > counts[option] ? best : option
  );

const summarize = (subjectId: number, votes: Votes): SubjectReport => {
  const moods: Record<Mood, number> = { happy: 0, neutral: 0, sad: 0 };
  const futures: Record<Future, number> = { up: 0, down: 0, neutral: 0 };
  const all = Object.values(votes);

  all.forEach((vote) => {
    moods[vote.mood] += 1;
    futures[vote.future] += 1;
  });

  const percent = (count: number) => (count / all.length) * 100;
  const topMood = mostCommon<Mood>(["happy", "neutral", "sad"], moods);
  const topFuture = mostCommon<Future>(["up", "down", "neutral"], futures);

  return {
    subjectId,
    votes,
    moodPercentages: {
      happy: percent(moods.happy),
      neutral: percent(moods.neutral),
      sad: percent(moods.sad),
    },
    futurePercentages: {
      up: percent(futures.up),
      down: percent(futures.down),
      neutral: percent(futures.neutral),
    },
    topMood,
    topFuture,
    // An unclear future is only worrying if the team isn't happy today.
    needsAttention:
      topFuture === "down" || (topFuture === "neutral" && topMood !== "happy"),
  };
};

/**
 * Builds the game report. `rounds` must be in the order they were played: when
 * a subject was replayed, each player's latest vote wins, and players who
 * skipped the replay keep their earlier one. Subjects without votes are left out.
 */
export const buildReport = (rounds: ClosedRound[]): SubjectReport[] => {
  const bySubject = new Map<number, Votes>();
  rounds.forEach(({ subjectId, votes }) => {
    bySubject.set(subjectId, { ...bySubject.get(subjectId), ...votes });
  });

  return Array.from(bySubject.entries())
    .filter(([, votes]) => Object.keys(votes).length > 0)
    .sort(([a], [b]) => a - b)
    .map(([subjectId, votes]) => summarize(subjectId, votes));
};
