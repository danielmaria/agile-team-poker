import { buildReport } from "./report";
import { parseRoomId } from "./roomId";
import type { Future, Mood, Vote } from "./types";

const good: Vote = { mood: "happy", future: "up" };
const bad: Vote = { mood: "sad", future: "down" };

describe("buildReport", () => {
  test("keeps each player's latest vote when a subject is replayed", () => {
    const [report] = buildReport([
      { subjectId: 1, votes: { ana: bad, bob: bad } },
      { subjectId: 1, votes: { ana: good } },
    ]);
    expect(report.votes).toEqual({ ana: good, bob: bad });
  });

  test("sorts by subject and leaves out subjects without votes", () => {
    const report = buildReport([
      { subjectId: 7, votes: { ana: good } },
      { subjectId: 3, votes: {} },
      { subjectId: 2, votes: { ana: good } },
    ]);
    expect(report.map((r) => r.subjectId)).toEqual([2, 7]);
  });

  test("resolves ties to the worse mood and to a neutral future", () => {
    const [report] = buildReport([
      {
        subjectId: 1,
        votes: { ana: good, bob: { mood: "sad", future: "neutral" } },
      },
    ]);
    expect(report.topMood).toBe("sad");
    expect(report.topFuture).toBe("neutral");
    expect(report.moodPercentages).toEqual({ happy: 50, neutral: 0, sad: 50 });
  });

  test("flags a bleak future, or an unclear one when the mood isn't happy", () => {
    const flag = (mood: Mood, future: Future) =>
      buildReport([{ subjectId: 1, votes: { ana: { mood, future } } }])[0]
        .needsAttention;
    expect(flag("happy", "down")).toBe(true);
    expect(flag("neutral", "neutral")).toBe(true);
    expect(flag("sad", "neutral")).toBe(true);
    expect(flag("happy", "neutral")).toBe(false);
    expect(flag("sad", "up")).toBe(false);
  });
});

describe("parseRoomId", () => {
  const id = "AbCdEfGhIjKlMnOpQr12";

  test("accepts a code or an invite link", () => {
    expect(parseRoomId(` ${id} `)).toBe(id);
    expect(parseRoomId(`https://example.com/?roomHash=${id}`)).toBe(id);
    expect(parseRoomId(`?a=1&roomHash=${id}&b=2`)).toBe(id);
  });

  test("rejects anything else", () => {
    ["", "short", `${id}x`, `${id.slice(0, 18)}/a`, "?roomHash=../x"].forEach(
      (input) => expect(parseRoomId(input)).toBeNull()
    );
  });
});
