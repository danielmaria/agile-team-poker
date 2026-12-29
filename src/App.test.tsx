import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { AuthService } from "./services/AuthService";

jest.mock("./services/AuthService", () => ({
  AuthService: {
    onUserChanged: jest.fn(),
    signInWithGoogle: jest.fn(),
    signOut: jest.fn(),
  },
}));
jest.mock("./services/RoomService", () => ({ RoomService: {} }));
jest.mock("./services/ProfileService", () => ({
  ProfileService: {
    getProfile: () => Promise.resolve(undefined),
    onPastRooms: () => () => {},
  },
}));
jest.mock("./components/Dashboard", () => ({
  __esModule: true,
  default: (props: any) => mockDashboard(props),
}));

function mockDashboard({ roomId, onUnavailable, onSignOut }: any) {
  return (
    <div>
      <p>In room {roomId}</p>
      <button onClick={onUnavailable}>lose access</button>
      <button onClick={onSignOut}>sign out</button>
    </div>
  );
}

const onUserChanged = AuthService.onUserChanged as jest.Mock;
const signOut = AuthService.signOut as jest.Mock;
const ROOM = "AbCdEfGhIjKlMnOpQr12";
const OTHER = "ZbCdEfGhIjKlMnOpQr12";

const start = (user: object | null) => {
  render(<App />);
  act(() => onUserChanged.mock.calls[0][0](user));
};
const ana = { uid: "ana", displayName: "Ana" };

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/");
  onUserChanged.mockReset();
  onUserChanged.mockReturnValue(() => {});
  signOut.mockReset();
});

test("asks for the Google login and forgets old saved passwords", () => {
  localStorage.setItem("user", '{"password":"secret"}');
  start(null);
  expect(
    screen.getByRole("button", { name: "Sign in with Google" })
  ).toBeInTheDocument();
  expect(localStorage.getItem("user")).toBeNull();
});

test("returns to the saved room", () => {
  localStorage.setItem("roomId", ROOM);
  start(ana);
  expect(screen.getByText(`In room ${ROOM}`)).toBeInTheDocument();
});

test("an invite to another room wins over the saved one", async () => {
  localStorage.setItem("roomId", ROOM);
  window.history.replaceState({}, "", `/?roomHash=${OTHER}`);
  start(ana);
  expect(await screen.findByLabelText(/Room code/)).toHaveValue(OTHER);
});

test("goes back to the lobby, with a reason, when the room is gone", async () => {
  localStorage.setItem("roomId", ROOM);
  start(ana);
  fireEvent.click(screen.getByText("lose access"));
  expect(await screen.findByRole("alert")).toHaveTextContent("not in that room");
  expect(localStorage.getItem("roomId")).toBeNull();
});

test("signing out also leaves the room", () => {
  localStorage.setItem("roomId", ROOM);
  start(ana);
  fireEvent.click(screen.getByText("sign out"));
  expect(signOut).toHaveBeenCalledTimes(1);
  expect(localStorage.getItem("roomId")).toBeNull();
});

test("offers a practice game before the login, and comes back from it", () => {
  start(null);
  fireEvent.click(
    screen.getByRole("button", { name: "Try it without logging in" })
  );
  expect(screen.getByRole("status")).toHaveTextContent("Pull up a chair");
  fireEvent.click(screen.getByRole("button", { name: "Menu" }));
  fireEvent.click(screen.getByRole("button", { name: "Exit practice" }));
  expect(
    screen.getByRole("button", { name: "Sign in with Google" })
  ).toBeInTheDocument();
});
