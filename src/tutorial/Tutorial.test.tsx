import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import Tutorial, { TEAMMATE_DELAY } from "./Tutorial";

const press = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name }));
const coach = () => screen.getByRole("status");
const gone = () =>
  waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  );
const teammatesPlay = () =>
  act(() => {
    jest.advanceTimersByTime(3 * TEAMMATE_DELAY);
  });

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
});

const playRound = async (topic: number) => {
  press("Choose a topic");
  press(`Start topic ${topic}`);
  await gone();
  expect(coach()).toHaveTextContent("Your turn");

  press("Play cards");
  press(/^Happy/);
  press(/^Up/);
  press("Play");
  await gone();
  teammatesPlay();
  expect(coach()).toHaveTextContent("Everyone has played");

  press("Reveal cards");
};

test("plays two rounds, explaining each, and ends with the report", async () => {
  const onExit = jest.fn();
  render(<Tutorial onExit={onExit} />);
  expect(coach()).toHaveTextContent("Pull up a chair");

  await playRound(1);
  await waitFor(() => expect(coach()).toHaveTextContent("No warning"));
  expect(coach()).toHaveTextContent("the arrow is green");

  press("See cards");
  expect(coach()).not.toHaveTextContent("the arrow is green");
  press("Explain");

  await playRound(2);
  await waitFor(() => expect(coach()).toHaveTextContent("⚠️"));

  press("See report");
  expect(
    await screen.findByText("⚠️ May be a problem in future sprints")
  ).toBeInTheDocument();
  press("Close");
  await gone();

  press("Finish practice");
  expect(onExit).toHaveBeenCalledTimes(1);
});

test("teammates' cards stay hidden until the reveal", async () => {
  render(<Tutorial onExit={() => {}} />);
  press("Choose a topic");
  press("Start topic 4");
  await gone();
  teammatesPlay();

  expect(screen.getAllByText("Played")).toHaveLength(3);
  expect(screen.queryByText("Sad")).not.toBeInTheDocument();
});
