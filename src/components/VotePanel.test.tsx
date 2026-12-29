import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { Round, Vote } from "../game/types";
import VotePanel from "./VotePanel";

const sendVote = jest.fn();
const showSnackbar = jest.fn();
const round: Round = { id: "r1", subjectId: 7, status: "open", startedAt: 0 };

const renderPanel = (ownVote?: Vote) =>
  render(
    <VotePanel
      round={round}
      ownVote={ownVote}
      onPlay={sendVote}
      showSnackbar={showSnackbar}
    />
  );
const press = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  sendVote.mockReset();
  showSnackbar.mockReset();
  sendVote.mockResolvedValue(undefined);
  jest.spyOn(console, "error").mockImplementation(() => {});
});

test("shows the topic and the meaning of every card", () => {
  renderPanel();
  press("Play cards");
  expect(
    screen.getByText("The roles of team members are well defined.")
  ).toBeInTheDocument();
  expect(screen.getByText("I feel good about this")).toBeInTheDocument();
  expect(screen.getByText("It could go either way")).toBeInTheDocument();
});

test("needs both cards, then sends them and closes", async () => {
  renderPanel();
  press("Play cards");
  expect(screen.getByRole("button", { name: "Choose two cards" })).toBeDisabled();
  press(/^Sad/);
  expect(screen.getByRole("button", { name: "Choose a future" })).toBeDisabled();
  press(/^Up/);
  press("Play");

  expect(sendVote).toHaveBeenCalledWith({ mood: "sad", future: "up" });
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  );
});

test("keeps the choice when sending fails", async () => {
  sendVote.mockRejectedValue(new Error("offline"));
  renderPanel();
  press("Play cards");
  press(/^Happy/);
  press(/^Down/);
  press("Play");

  await waitFor(() =>
    expect(showSnackbar).toHaveBeenCalledWith(expect.any(String), "error")
  );
  expect(screen.getByRole("button", { name: /^Happy/ })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  expect(screen.getByRole("button", { name: "Play" })).toBeEnabled();
});

test("starts from the cards already played", () => {
  renderPanel({ mood: "neutral", future: "down" });
  press("Change cards");
  expect(screen.getByRole("button", { name: /^Neutral/ })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  expect(screen.getByRole("button", { name: /^Down/ })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
});
