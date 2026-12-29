import React, { useCallback, useEffect, useState } from "react";
import { Alert, Snackbar, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import ShareIcon from "@mui/icons-material/Share";
import CurrentSubject from "./CurrentSubject";
import PlayerMenu from "./PlayerMenu";
import PokerTable from "./PokerTable";
import RoomLayout, { DockActions } from "./RoomLayout";
import RoundsControl from "./RoundsControl";
import VotePanel from "./VotePanel";
import type { Round, ShowSnackbar } from "../game/types";
import { useRoom } from "../hooks/useRoom";
import { ProfileService } from "../services/ProfileService";
import { RoomService } from "../services/RoomService";
import { useI18n } from "../i18n";

interface DashboardProps {
  roomId: string;
  uid: string;
  onLeave: () => void;
  onUnavailable: () => void;
  onSignOut: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  roomId,
  uid,
  onLeave,
  onUnavailable,
  onSignOut,
}) => {
  const { t } = useI18n();
  const { room, players, rounds, currentRound, votedUids, votes } = useRoom(
    roomId,
    uid,
    onUnavailable
  );
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );

  const isOrganizer = room?.ownerUid === uid;
  const isRoundOpen = currentRound?.status === "open";

  const me = players.find((player) => player.uid === uid);

  // Lists this room on the home page, so its code isn't needed to come back.
  const loadedRoomId = room?.id;
  const roomName = room?.name ?? "";
  useEffect(() => {
    if (!loadedRoomId) return;
    ProfileService.rememberRoom(uid, {
      id: loadedRoomId,
      name: roomName,
      organizer: isOrganizer,
    }).catch((error) => console.error("Failed to save the room:", error));
  }, [uid, loadedRoomId, roomName, isOrganizer]);

  const showSnackbar: ShowSnackbar = useCallback(
    (message, severity = "success") => {
      setSnackbarMessage(message);
      setSnackbarSeverity(severity);
      setSnackbarOpen(true);
    },
    []
  );
  const handleCloseSnackbar = () => setSnackbarOpen(false);

  const handleInvite = async () => {
    const url = `${window.location.origin}/?roomHash=${roomId}`;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (isTouch && navigator.share) {
      try {
        await navigator.share({ title: "Agile Team Poker", url });
        return;
      } catch (error: any) {
        if (error?.name === "AbortError") return; // closed by the user
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      showSnackbar(t.room.linkCopied);
    } catch {
      showSnackbar(t.room.copyFailed, "error");
    }
  };

  const loadRounds = useCallback(
    (all: Round[]) => RoomService.fetchClosedRounds(roomId, all),
    [roomId]
  );

  return (
    <>
      <RoomLayout
        menu={
          <PlayerMenu
            player={me}
            subtitle={[roomName, isOrganizer ? t.common.organizer : t.common.player]
              .filter(Boolean)
              .join(" · ")}
            actions={[
              {
                label: t.common.invite,
                icon: <ShareIcon />,
                onClick: handleInvite,
              },
            ]}
            exits={[
              {
                label: t.menu.myRooms,
                icon: <MeetingRoomIcon />,
                onClick: onLeave,
              },
              { label: t.common.signOut, icon: <LogoutIcon />, onClick: onSignOut },
            ]}
            game={{ rounds, players, loadRounds }}
          />
        }
        dock={
          <DockActions>
            {isOrganizer && (
              <RoundsControl
                rounds={rounds}
                currentRound={currentRound}
                missingVotes={Math.max(0, players.length - votedUids.length)}
                onStart={(subjectId) =>
                  RoomService.startRound(roomId, subjectId)
                }
                onReveal={() =>
                  RoomService.closeRound(roomId, currentRound!.id)
                }
                showSnackbar={showSnackbar}
              />
            )}
            {isRoundOpen ? (
              <VotePanel
                key={currentRound.id}
                round={currentRound}
                ownVote={votes[uid]}
                onPlay={(vote) =>
                  RoomService.sendVote(roomId, currentRound.id, uid, vote)
                }
                showSnackbar={showSnackbar}
              />
            ) : (
              !isOrganizer && (
                <Typography color="text.secondary" textAlign="center">
                  {t.room.waitingForRound}
                </Typography>
              )
            )}
          </DockActions>
        }
      >
        <PokerTable
          uid={uid}
          players={players}
          votedUids={votedUids}
          votes={votes}
          currentRound={currentRound}
        >
          <CurrentSubject
            round={currentRound}
            isOrganizer={isOrganizer}
            playerCount={players.length}
            voteCount={votedUids.length}
            onInvite={handleInvite}
          />
        </PokerTable>
      </RoomLayout>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{ top: { xs: 64, sm: 76 } }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          closeText={t.common.close}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Dashboard;
