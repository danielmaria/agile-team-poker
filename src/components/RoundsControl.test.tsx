import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { Round } from "../game/types";
import RoundsControl from "./RoundsControl";

const startRound = jest.fn();
const closeRound = jest.fn();
const showSnackbar = jest.fn();

const renderControl = (status?: Round["status"], missingVotes = 0) => {
  const rounds: Round[] = status
    ? [{ id: "r1", subjectId: 3, status, startedAt: 0 }]
    : [];
  return render(
    <RoundsControl
      rounds={rounds}
      currentRound={rounds[0]}
      missingVotes={missingVotes}
      onStart={startRound}
      onReveal={closeRound}
      showSnackbar={showSnackbar}
    />
  );
};
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  [startRound, closeRound].forEach((mock) => {
    mock.mockReset();
    mock.mockResolvedValue(undefined);
  });
  showSnackbar.mockReset();
  jest.spyOn(console, "error").mockImplementation(() => {});
});

test("starts the chosen topic, or restarts one already played", async () => {
  renderControl("closed");
  press("Choose a topic");
  expect(
    screen.getByRole("button", { name: "Restart topic 3" })
  ).toBeInTheDocument();
  press("Start topic 5");

  expect(startRound).toHaveBeenCalledWith(5);
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  );
});

test("reveals at once when everyone has played", async () => {
  renderControl("open");
  press("Reveal cards");
  expect(closeRound).toHaveBeenCalledTimes(1);
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "Reveal cards" })).toBeEnabled()
  );
});

test("asks first when someone hasn't played", async () => {
  renderControl("open", 2);
  press("Reveal cards");
  expect(
    screen.getByText(/2 players haven't played yet/)
  ).toBeInTheDocument();
  expect(closeRound).not.toHaveBeenCalled();

  press("Reveal");
  expect(closeRound).toHaveBeenCalledTimes(1);
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  );
});

test("reports a failure to start", async () => {
  startRound.mockRejectedValue(new Error("offline"));
  renderControl();
  press("Choose a topic");
  press("Start topic 1");
  await waitFor(() =>
    expect(showSnackbar).toHaveBeenCalledWith(expect.any(String), "error")
  );
});
