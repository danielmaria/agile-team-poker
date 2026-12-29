import { act, renderHook } from "@testing-library/react";
import type { Round } from "../game/types";
import { RoomService } from "../services/RoomService";
import { useRoom } from "./useRoom";

jest.mock("../services/RoomService", () => ({
  RoomService: {
    onRoom: jest.fn(),
    onPlayers: jest.fn(),
    onRounds: jest.fn(),
    onVoted: jest.fn(),
    onOwnVote: jest.fn(),
    onRevealedVotes: jest.fn(),
  },
}));

const service = RoomService as unknown as Record<string, jest.Mock>;
const stop: Record<string, jest.Mock> = {};
const onUnavailable = jest.fn();
const round = (id: string, status: Round["status"]): Round => ({
  id,
  subjectId: 1,
  status,
  startedAt: 0,
});

beforeEach(() => {
  onUnavailable.mockReset();
  Object.keys(service).forEach((name) => {
    stop[name] = jest.fn();
    service[name].mockReset();
    service[name].mockReturnValue(stop[name]);
  });
  jest.spyOn(console, "error").mockImplementation(() => {});
});

const start = () => {
  const hook = renderHook(() => useRoom("room", "ana", onUnavailable));
  const sendRounds = service.onRounds.mock.calls[0][1];
  return { ...hook, sendRounds: (r: Round[]) => act(() => sendRounds(r)) };
};

test("only asks for everyone's votes once the round is closed", () => {
  const { sendRounds } = start();
  expect(service.onOwnVote).not.toHaveBeenCalled();

  sendRounds([round("r1", "open")]);
  expect(service.onOwnVote.mock.calls[0].slice(0, 3)).toEqual([
    "room",
    "r1",
    "ana",
  ]);
  expect(service.onRevealedVotes).not.toHaveBeenCalled();

  sendRounds([round("r1", "closed")]);
  expect(stop.onOwnVote).toHaveBeenCalledTimes(1);
  expect(service.onRevealedVotes.mock.calls[0].slice(0, 2)).toEqual([
    "room",
    "r1",
  ]);
});

test("a new round starts without the previous votes", () => {
  const { result, sendRounds } = start();
  sendRounds([round("r1", "closed")]);
  act(() => {
    service.onRevealedVotes.mock.calls[0][2]({
      bob: { mood: "sad", future: "up" },
    });
    service.onVoted.mock.calls[0][2](["bob"]);
  });
  expect(result.current.votedUids).toEqual(["bob"]);

  sendRounds([round("r1", "closed"), round("r2", "open")]);
  expect(result.current.currentRound?.id).toBe("r2");
  expect(result.current.votes).toEqual({});
  expect(result.current.votedUids).toEqual([]);
});

test("reports an unreadable room and stops listening on leave", () => {
  const { unmount } = start();
  act(() => service.onRoom.mock.calls[0][2](new Error("denied")));
  expect(onUnavailable).toHaveBeenCalledTimes(1);

  unmount();
  ["onRoom", "onPlayers", "onRounds"].forEach((name) =>
    expect(stop[name]).toHaveBeenCalledTimes(1)
  );
});
