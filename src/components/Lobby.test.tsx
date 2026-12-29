import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { PastRoom } from "../game/types";
import { ProfileService } from "../services/ProfileService";
import { RoomService } from "../services/RoomService";
import Lobby from "./Lobby";
import type { ErrorKey } from "../i18n";

jest.mock("../services/RoomService", () => ({
  RoomService: { createRoom: jest.fn(), joinRoom: jest.fn() },
}));
jest.mock("../services/ProfileService", () => ({
  ProfileService: {
    getProfile: jest.fn(),
    saveProfile: jest.fn(),
    onPastRooms: jest.fn(),
    forgetRoom: jest.fn(),
  },
}));

const createRoom = RoomService.createRoom as jest.Mock;
const joinRoom = RoomService.joinRoom as jest.Mock;
const getProfile = ProfileService.getProfile as jest.Mock;
const saveProfile = ProfileService.saveProfile as jest.Mock;
const onPastRooms = ProfileService.onPastRooms as jest.Mock;
const forgetRoom = ProfileService.forgetRoom as jest.Mock;
const onEnterRoom = jest.fn();
const ROOM = "AbCdEfGhIjKlMnOpQr12";
const user = { uid: "ana", displayName: "Ana" } as any;
const saved = { name: "Annie", avatar: "avatar4" };
const pastRoom: PastRoom = {
  id: ROOM,
  name: "Sprint 12",
  organizer: true,
  playedAt: 0,
};

const renderLobby = async (
  invitedRoomId: string | null = null,
  notice?: ErrorKey
) => {
  render(
    <Lobby
      user={user}
      invitedRoomId={invitedRoomId}
      notice={notice}
      onEnterRoom={onEnterRoom}
      onSignOut={() => {}}
    />
  );
  await screen.findByRole("group", { name: "Create or join a room" });
};
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));
const type = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const listRooms = (rooms: PastRoom[]) =>
  onPastRooms.mockImplementation((_, callback) => {
    callback(rooms);
    return () => {};
  });

beforeEach(() => {
  [createRoom, joinRoom, onEnterRoom, forgetRoom].forEach((mock) =>
    mock.mockReset()
  );
  createRoom.mockResolvedValue(ROOM);
  joinRoom.mockResolvedValue(undefined);
  forgetRoom.mockResolvedValue(undefined);
  getProfile.mockResolvedValue(undefined);
  saveProfile.mockResolvedValue(undefined);
  listRooms([]);
  jest.spyOn(console, "error").mockImplementation(() => {});
});

test("creates a room and remembers the name and avatar", async () => {
  await renderLobby();
  type(/Player name/, "  Ana Maria ");
  press("Avatar 2");
  type(/Room name/, " Sprint 12 ");
  press("Create Room");
  await waitFor(() => expect(onEnterRoom).toHaveBeenCalledWith(ROOM));
  expect(createRoom).toHaveBeenCalledWith(
    "ana",
    "Ana Maria",
    "avatar2",
    "Sprint 12"
  );
  expect(saveProfile).toHaveBeenCalledWith("ana", {
    name: "Ana Maria",
    avatar: "avatar2",
  });
});

test("sits down as last time, and can change that", async () => {
  getProfile.mockResolvedValue(saved);
  await renderLobby();
  expect(screen.getByText("Annie")).toBeInTheDocument();
  expect(screen.queryByLabelText(/Player name/)).not.toBeInTheDocument();

  press("Change");
  expect(screen.getByLabelText(/Player name/)).toHaveValue("Annie");
  expect(screen.getByRole("button", { name: "Avatar 4" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
});

test("goes back to a past room without its code", async () => {
  getProfile.mockResolvedValue(saved);
  listRooms([pastRoom]);
  await renderLobby();
  fireEvent.click(screen.getByText("Sprint 12"));
  await waitFor(() => expect(onEnterRoom).toHaveBeenCalledWith(ROOM));
  expect(joinRoom).toHaveBeenCalledWith(ROOM, "ana", "Annie", "avatar4");
});

test("asks before removing a room from the list", async () => {
  listRooms([pastRoom]);
  await renderLobby();
  press("Remove Sprint 12 from your rooms");
  expect(forgetRoom).not.toHaveBeenCalled();
  press("Remove");
  expect(forgetRoom).toHaveBeenCalledWith("ana", ROOM);
});

test("asks for an avatar before doing anything", async () => {
  await renderLobby();
  press("Create Room");
  expect(screen.getByRole("alert")).toHaveTextContent("select an avatar");
  expect(createRoom).not.toHaveBeenCalled();
});

test("an invite opens the join form, filled in", async () => {
  await renderLobby(ROOM);
  expect(screen.getByLabelText(/Room code/)).toHaveValue(ROOM);
  press("Avatar 1");
  press("Join Room");
  await waitFor(() => expect(onEnterRoom).toHaveBeenCalledWith(ROOM));
  expect(joinRoom).toHaveBeenCalledWith(ROOM, "ana", "Ana", "avatar1");
});

test("rejects an invalid code without contacting the server", async () => {
  await renderLobby();
  press("Join a room");
  type(/Room code/, "../limits/ana");
  press("Avatar 1");
  press("Join Room");
  expect(screen.getByRole("alert")).toHaveTextContent("not valid");
  expect(joinRoom).not.toHaveBeenCalled();
});

test("explains refusals", async () => {
  createRoom.mockRejectedValue({ code: "permission-denied" });
  joinRoom.mockRejectedValue({ code: "permission-denied" });
  await renderLobby(ROOM);
  press("Avatar 1");
  press("Join Room");
  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent("Room not found")
  );
  press("Create room");
  press("Create Room");
  await waitFor(() =>
    expect(screen.getByRole("alert")).toHaveTextContent("wait 30 seconds")
  );
  expect(onEnterRoom).not.toHaveBeenCalled();
});

test("shows why the player is back in the lobby", async () => {
  await renderLobby(null, "roomUnavailable");
  expect(screen.getByRole("alert")).toHaveTextContent("not in that room");
});
