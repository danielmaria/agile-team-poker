import React, { useCallback, useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import type { User } from "firebase/auth";
import Dashboard from "./components/Dashboard";
import Lobby from "./components/Lobby";
import SignIn from "./components/SignIn";
import { parseRoomId } from "./game/roomId";
import { AuthService } from "./services/AuthService";
import Tutorial from "./tutorial/Tutorial";
import { ErrorKey, useI18n } from "./i18n";

const ROOM_KEY = "roomId";

const App: React.FC = () => {
  const { t } = useI18n();
  // undefined while Firebase restores the session, null when signed out
  const [user, setUser] = useState<User | null>();
  const [roomId, setRoomId] = useState(() => localStorage.getItem(ROOM_KEY));
  const [invitedRoomId, setInvitedRoomId] = useState(() =>
    parseRoomId(window.location.search)
  );
  const [notice, setNotice] = useState<ErrorKey>();
  const [isPractising, setIsPractising] = useState(false);

  useEffect(() => {
    // Sessions from before the Google login kept the room password in here.
    localStorage.removeItem("user");
    return AuthService.onUserChanged(setUser);
  }, []);

  const enterRoom = (id: string) => {
    localStorage.setItem(ROOM_KEY, id);
    setRoomId(id);
    setInvitedRoomId(null);
    setNotice(undefined);
    window.history.replaceState({}, "", window.location.pathname);
  };

  const leaveRoom = useCallback(() => {
    localStorage.removeItem(ROOM_KEY);
    setRoomId(null);
  }, []);

  const handleRoomUnavailable = useCallback(() => {
    leaveRoom();
    setNotice("roomUnavailable");
  }, [leaveRoom]);

  const handleSignOut = () => {
    leaveRoom();
    AuthService.signOut();
  };

  if (user === undefined) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress aria-label={t.common.loading} />
      </Box>
    );
  }

  if (!user) {
    return isPractising ? (
      <Tutorial onExit={() => setIsPractising(false)} />
    ) : (
      <SignIn onPractise={() => setIsPractising(true)} />
    );
  }

  // An invite link to another room wins over the room that was open before.
  if (roomId && (!invitedRoomId || invitedRoomId === roomId)) {
    return (
      <Dashboard
        key={`${roomId}/${user.uid}`}
        roomId={roomId}
        uid={user.uid}
        onLeave={leaveRoom}
        onUnavailable={handleRoomUnavailable}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <Lobby
      user={user}
      invitedRoomId={invitedRoomId}
      notice={notice}
      onEnterRoom={enterRoom}
      onSignOut={handleSignOut}
    />
  );
};

export default App;
