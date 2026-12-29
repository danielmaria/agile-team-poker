import { render, screen, within } from "@testing-library/react";
import type { Player, Round } from "../game/types";
import PokerTable from "./PokerTable";

const players: Player[] = [
  { uid: "ana", name: "Ana", avatar: "avatar1" },
  { uid: "bob", name: "Bob", avatar: "avatar2" },
  { uid: "cid", name: "Cid", avatar: "avatar3" },
];
const round = (status: Round["status"]): Round => ({
  id: "r1",
  subjectId: 1,
  status,
  startedAt: 0,
});
const seat = (name: RegExp) =>
  within(screen.getByText(name).closest("li")!);

test("an open round shows who played, and only the player's own cards", () => {
  render(
    <PokerTable
      uid="ana"
      players={players}
      votedUids={["ana", "bob"]}
      votes={{ ana: { mood: "happy", future: "up" } }}
      currentRound={round("open")}
    >
      topic
    </PokerTable>
  );
  expect(seat(/^Ana/).getByText("Happy")).toBeInTheDocument();
  expect(seat(/^Bob/).getByText("Played")).toBeInTheDocument();
  expect(seat(/^Cid/).getByText("Choosing...")).toBeInTheDocument();
});

test("a closed round shows every card", () => {
  render(
    <PokerTable
      uid="ana"
      players={players}
      votedUids={["bob"]}
      votes={{ bob: { mood: "sad", future: "down" } }}
      currentRound={round("closed")}
    >
      topic
    </PokerTable>
  );
  expect(seat(/^Bob/).getByText("Sad")).toBeInTheDocument();
  expect(seat(/^Bob/).getByText("Down")).toBeInTheDocument();
  expect(seat(/^Cid/).getByText("Didn't play")).toBeInTheDocument();
});
