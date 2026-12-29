import React, { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import type { User } from "firebase/auth";
import CenteredPage from "./CenteredPage";
import PastRooms from "./PastRooms";
import PlayerMenu from "./PlayerMenu";
import SeatPicker, { MAX_NAME_LENGTH } from "./SeatPicker";
import { parseRoomId } from "../game/roomId";
import type { PastRoom } from "../game/types";
import { getAvatarImage } from "../helpers/avatarHelper";
import { ProfileService } from "../services/ProfileService";
import { RoomService } from "../services/RoomService";
import { colors } from "../theme";
import { ErrorKey, useI18n } from "../i18n";

interface LobbyProps {
  user: User;
  invitedRoomId: string | null;
  /** Why the player is back here. */
  notice?: ErrorKey;
  onEnterRoom: (roomId: string) => void;
  onSignOut: () => void;
}

/** The home page: your seat, the rooms you know, and new ones. */
const Lobby: React.FC<LobbyProps> = ({
  user,
  invitedRoomId,
  notice,
  onEnterRoom,
  onSignOut,
}) => {
  const { t } = useI18n();
  const [mode, setMode] = useState<"create" | "join">(
    invitedRoomId ? "join" : "create"
  );
  const [name, setName] = useState(
    (user.displayName || "").slice(0, MAX_NAME_LENGTH)
  );
  const [avatar, setAvatar] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomCode, setRoomCode] = useState(invitedRoomId || "");
  const [rooms, setRooms] = useState<PastRoom[]>([]);
  // Unknown until the saved profile is read, so the picker doesn't flash.
  const [isEditing, setIsEditing] = useState<boolean>();
  const [error, setError] = useState(notice);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    ProfileService.getProfile(user.uid)
      .catch((err) => {
        console.error("Failed to load the profile:", err);
        return undefined;
      })
      .then((profile) => {
        if (!isCurrent) return;
        if (profile) {
          setName(profile.name);
          setAvatar(profile.avatar);
        }
        setIsEditing(!profile);
      });
    return () => {
      isCurrent = false;
    };
  }, [user.uid]);

  useEffect(
    () =>
      ProfileService.onPastRooms(user.uid, setRooms, (err) =>
        console.error("Failed to load the rooms:", err)
      ),
    [user.uid]
  );

  const playerName = name.trim();

  /** Sits the player down: saves the seat, then enters the room. */
  const enter = async (
    action: () => Promise<string>,
    refusal: ErrorKey
  ): Promise<void> => {
    if (!playerName || !avatar) {
      setIsEditing(true);
      setError("nameAndAvatar");
      return;
    }
    setError(undefined);
    setIsLoading(true);
    try {
      const roomId = await action();
      // Not worth keeping anyone out of the room for.
      ProfileService.saveProfile(user.uid, {
        name: playerName,
        avatar,
      }).catch((err) => console.error("Failed to save the profile:", err));
      onEnterRoom(roomId);
    } catch (err: any) {
      console.error("Failed to enter the room:", err);
      setIsLoading(false);
      setError(
        err?.code === "permission-denied"
          ? refusal
          : "generic"
      );
    }
  };

  const join = async (roomId: string) => {
    await RoomService.joinRoom(roomId, user.uid, playerName, avatar);
    return roomId;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode === "create") {
      enter(
        () =>
          RoomService.createRoom(
            user.uid,
            playerName,
            avatar,
            roomName.trim()
          ),
        "cooldown"
      );
      return;
    }
    const roomId = parseRoomId(roomCode);
    if (!roomId) {
      setError("invalidCode");
      return;
    }
    enter(
      () => join(roomId),
      "roomNotFound"
    );
  };

  const openPastRoom = (room: PastRoom) =>
    enter(
      () => join(room.id),
      "roomNotOpened"
    );

  const forgetRoom = (room: PastRoom) =>
    ProfileService.forgetRoom(user.uid, room.id).catch((err) => {
      console.error("Failed to remove the room:", err);
      setError("forgetFailed");
    });

  const heading = { textAlign: "left", mt: 3, mb: 1 } as const;

  return (
    <CenteredPage
      menu={
        <PlayerMenu
          player={{ name: playerName || t.common.player, avatar }}
          exits={[
            { label: t.common.signOut, icon: <LogoutIcon />, onClick: onSignOut },
          ]}
        />
      }
    >
      <Typography variant="h5" component="h1" mb={2}>
        Agile Team Poker
      </Typography>

      {isEditing === undefined ? (
        <CircularProgress aria-label={t.lobby.loadingSeat} />
      ) : (
        <Box component="form" onSubmit={handleSubmit} noValidate>
          {isEditing ? (
            <SeatPicker
              name={name}
              avatar={avatar}
              onName={setName}
              onAvatar={setAvatar}
            />
          ) : (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 1.5,
                borderRadius: "14px",
                border: "1px solid rgb(242 193 78 / 55%)",
                textAlign: "left",
              }}
            >
              <Avatar
                alt=""
                src={getAvatarImage(avatar)}
                sx={{
                  width: 56,
                  height: 56,
                  border: `2px solid ${colors.brass}`,
                }}
              />
              <Box flexGrow={1} minWidth={0}>
                <Typography variant="caption">{t.lobby.playingAs}</Typography>
                <Typography variant="h6" noWrap>
                  {name}
                </Typography>
              </Box>
              <Button
                onClick={() => setIsEditing(true)}
                sx={{ minHeight: 44 }}
              >
                {t.lobby.change}
              </Button>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2, textAlign: "left" }}>
              {t.errors[error]}
            </Alert>
          )}

          {/* An invitation comes first; the list would only distract. */}
          {!invitedRoomId && rooms.length > 0 && (
            <>
              <Typography variant="h6" component="h2" sx={heading}>
                {t.lobby.yourRooms}
              </Typography>
              <PastRooms
                rooms={rooms}
                disabled={isLoading}
                onOpen={openPastRoom}
                onForget={forgetRoom}
              />
            </>
          )}

          <Typography variant="h6" component="h2" sx={heading}>
            {invitedRoomId ? t.lobby.invited : t.lobby.newTable}
          </Typography>
          <ToggleButtonGroup
            color="primary"
            fullWidth
            value={mode}
            exclusive
            onChange={(_, newMode) => {
              if (newMode) {
                setMode(newMode);
                setError(undefined);
              }
            }}
            aria-label={t.lobby.createOrJoin}
          >
            <ToggleButton value="create">{t.lobby.createTab}</ToggleButton>
            <ToggleButton value="join">{t.lobby.joinTab}</ToggleButton>
          </ToggleButtonGroup>

          {mode === "create" ? (
            <TextField
              label={t.lobby.roomName}
              fullWidth
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              inputProps={{ maxLength: MAX_NAME_LENGTH }}
              margin="normal"
            />
          ) : (
            <TextField
              label={t.lobby.roomCode}
              required
              fullWidth
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              margin="normal"
            />
          )}

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{ mt: 1, minHeight: 48 }}
            disabled={isLoading}
          >
            {isLoading ? (
              <CircularProgress size={24} />
            ) : mode === "create" ? (
              t.lobby.create
            ) : (
              t.lobby.join
            )}
          </Button>
        </Box>
      )}
    </CenteredPage>
  );
};

export default Lobby;
