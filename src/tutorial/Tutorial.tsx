import React, { useCallback, useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import CurrentSubject from "../components/CurrentSubject";
import PlayerMenu from "../components/PlayerMenu";
import PokerTable from "../components/PokerTable";
import ReportGenerator from "../components/ReportGenerator";
import RoomLayout, { DockActions } from "../components/RoomLayout";
import RoundsControl from "../components/RoundsControl";
import VotePanel from "../components/VotePanel";
import { teammates, teammateVotes, YOU } from "../game/practice";
import { buildReport } from "../game/report";
import type { Round, Vote, Votes } from "../game/types";
import Coach, { Phase } from "./Coach";
import { useI18n } from "../i18n";

export const TEAMMATE_DELAY = 1200;

/**
 * A practice game played entirely in the browser: no login, and nothing is
 * stored or sent. It uses the same table and controls as a real room.
 */
const Tutorial: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const { t } = useI18n();
  const you = { ...YOU, name: t.practice.you };
  const players = [you, ...teammates];
  const [rounds, setRounds] = useState<Round[]>([]);
  /** Every card played, by round id. */
  const [played, setPlayed] = useState<Record<string, Votes>>({});
  const [isReportOpen, setIsReportOpen] = useState(false);

  const currentRound: Round | undefined = rounds[rounds.length - 1];
  const roundId = currentRound?.id;
  const isOpen = currentRound?.status === "open";
  const isClosed = currentRound?.status === "closed";
  const roundIndex = rounds.length - 1;

  const cards = (roundId && played[roundId]) || {};
  const votedUids = Object.keys(cards);
  const ownVote: Vote | undefined = cards[YOU.uid];
  const visibleVotes: Votes = isClosed
    ? cards
    : ownVote
    ? { [YOU.uid]: ownVote }
    : {};
  const missingVotes = players.length - votedUids.length;

  const addVote = useCallback((id: string, uid: string, vote: Vote) => {
    setPlayed((all) => ({ ...all, [id]: { ...all[id], [uid]: vote } }));
  }, []);

  // The teammates put their cards down one at a time.
  useEffect(() => {
    if (!roundId || !isOpen) return;
    const timers = teammateVotes(roundIndex).map((vote, i) =>
      window.setTimeout(
        () => addVote(roundId, teammates[i].uid, vote),
        (i + 1) * TEAMMATE_DELAY
      )
    );
    return () => timers.forEach(window.clearTimeout);
  }, [roundId, isOpen, roundIndex, addVote]);

  const startRound = async (subjectId: number) => {
    setRounds((all) => [
      ...all,
      {
        id: `practice${all.length}`,
        subjectId,
        status: "open",
        startedAt: Date.now(),
      },
    ]);
  };

  const closeRound = async () => {
    setRounds((all) =>
      all.map((round) => ({ ...round, status: "closed" as const }))
    );
  };

  const loadRounds = useCallback(
    async (all: Round[]) =>
      all
        .filter((round) => round.status === "closed")
        .map(({ id, subjectId }) => ({ subjectId, votes: played[id] || {} })),
    [played]
  );

  const phase: Phase = !currentRound
    ? "start"
    : isClosed
    ? "result"
    : !ownVote
    ? "choose"
    : missingVotes
    ? "waiting"
    : "reveal";

  const result = isClosed
    ? buildReport([{ subjectId: currentRound.subjectId, votes: cards }])[0]
    : undefined;

  return (
    <>
      <RoomLayout
        menu={
          <PlayerMenu
            player={you}
            subtitle={t.practice.table}
            exits={[
              {
                label: t.practice.exit,
                icon: <LogoutIcon />,
                onClick: onExit,
              },
            ]}
            game={{ rounds, players, loadRounds }}
          />
        }
        dock={
          <>
            <Coach
              key={roundId}
              phase={phase}
              result={result}
              isFirstRound={rounds.length === 1}
            />
            <DockActions>
              <RoundsControl
                rounds={rounds}
                currentRound={currentRound}
                missingVotes={missingVotes}
                onStart={startRound}
                onReveal={closeRound}
                showSnackbar={() => {}}
              />
              {currentRound && isOpen && (
                <VotePanel
                  key={currentRound.id}
                  round={currentRound}
                  ownVote={ownVote}
                  onPlay={async (vote) =>
                    addVote(currentRound.id, YOU.uid, vote)
                  }
                  showSnackbar={() => {}}
                />
              )}
            </DockActions>
            {isClosed && rounds.length > 1 && (
              <Box display="flex" gap={1} mt={1}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setIsReportOpen(true)}
                  sx={{ minHeight: 44 }}
                >
                  {t.practice.seeReport}
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={onExit}
                  sx={{ minHeight: 44 }}
                >
                  {t.practice.finish}
                </Button>
              </Box>
            )}
          </>
        }
      >
        <PokerTable
          uid={YOU.uid}
          players={players}
          votedUids={votedUids}
          votes={visibleVotes}
          currentRound={currentRound}
        >
          <CurrentSubject
            round={currentRound}
            isOrganizer
            playerCount={players.length}
            voteCount={votedUids.length}
            idleHint={{
              title: t.practice.seatedTitle,
              text: t.practice.seatedText,
            }}
          />
        </PokerTable>
      </RoomLayout>

      {isReportOpen && (
        <ReportGenerator
          rounds={rounds}
          players={players}
          loadRounds={loadRounds}
          onClose={() => setIsReportOpen(false)}
        />
      )}
    </>
  );
};

export default Tutorial;
