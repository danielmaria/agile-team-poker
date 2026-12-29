import { en } from "../i18n/en";
import { explainResult, teammates, teammateVotes } from "./practice";
import { buildReport } from "./report";
import type { Future, Mood, Vote } from "./types";

const play = (roundIndex: number, yours: Vote) => {
  const votes: Record<string, Vote> = { you: yours };
  teammateVotes(roundIndex).forEach((vote, i) => {
    votes[teammates[i].uid] = vote;
  });
  return buildReport([{ subjectId: 1, votes }])[0];
};

test("the second round always shows the warning", () => {
  (["happy", "neutral", "sad"] as Mood[]).forEach((mood) =>
    (["up", "neutral", "down"] as Future[]).forEach((future) =>
      expect(play(1, { mood, future }).needsAttention).toBe(true)
    )
  );
});

test("explains the colour, the direction and the warning", () => {
  const good = explainResult(play(0, { mood: "happy", future: "up" }), en);
  expect(good.mood).toBe(
    "Today: 3 Happy, 1 Sad. So the arrow is green (Happy)."
  );
  expect(good.future).toBe(
    "Heading: 2 Up, 1 Down, 1 Unclear. So it points up (Up)."
  );
  expect(good.verdict).toMatch("No warning");

  const bad = explainResult(play(1, { mood: "happy", future: "up" }), en);
  expect(bad.mood).toMatch("arrow is red (Sad)");
  expect(bad.verdict).toMatch("expects this to get worse");
});

test("says how a tie was broken", () => {
  const tie = explainResult(play(2, { mood: "neutral", future: "up" }), en);
  expect(tie.mood).toMatch("A tie counts as the worse mood");
  expect(tie.future).toMatch("A tie counts as Unclear");
});
