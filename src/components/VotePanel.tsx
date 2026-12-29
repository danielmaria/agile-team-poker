import React, { useState } from "react";
import { Button, CircularProgress, Typography } from "@mui/material";
import type { Future, Mood, Round, ShowSnackbar, Vote } from "../game/types";
import { useCards } from "../helpers/cardHelper";
import BottomSheet from "./BottomSheet";
import CardPicker from "./CardPicker";
import { useI18n } from "../i18n";

interface VotePanelProps {
  /** Must be open. Use its id as `key`, so each round starts clean. */
  round: Round;
  ownVote?: Vote;
  onPlay: (vote: Vote) => Promise<void>;
  showSnackbar: ShowSnackbar;
}

/** The player's main action during a round: a button that opens the cards. */
const VotePanel: React.FC<VotePanelProps> = ({
  round,
  ownVote,
  onPlay,
  showSnackbar,
}) => {
  const { t } = useI18n();
  const { moodCards, futureCards } = useCards();
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [mood, setMood] = useState<Mood>();
  const [future, setFuture] = useState<Future>();

  const handleOpen = () => {
    setMood(ownVote?.mood);
    setFuture(ownVote?.future);
    setIsOpen(true);
  };

  const handlePlay = async () => {
    if (!mood || !future) return;
    setIsSending(true);
    try {
      await onPlay({ mood, future });
      setIsOpen(false);
    } catch (err) {
      console.error("Failed to send the vote:", err);
      showSnackbar(t.vote.failed, "error");
    } finally {
      setIsSending(false);
    }
  };

  const missing =
    !mood && !future
      ? t.vote.chooseBoth
      : !mood
      ? t.vote.chooseMood
      : t.vote.chooseFuture;

  return (
    <>
      <Button
        variant={ownVote ? "outlined" : "contained"}
        size="large"
        fullWidth
        onClick={handleOpen}
        sx={{ minHeight: 48, px: 1, whiteSpace: "nowrap" }}
      >
        {ownVote ? t.vote.change : t.vote.play}
      </Button>

      <BottomSheet
        open={isOpen}
        title={t.vote.title}
        onClose={() => setIsOpen(false)}
        footer={
          <Button
            variant="contained"
            size="large"
            fullWidth
            disabled={!mood || !future || isSending}
            onClick={handlePlay}
            sx={{ minHeight: 48 }}
          >
            {isSending ? (
              <CircularProgress size={24} />
            ) : mood && future ? (
              t.vote.submit
            ) : (
              missing
            )}
          </Button>
        }
      >
        <Typography color="text.secondary" mb={2}>
          {t.subjects[round.subjectId]?.name}
        </Typography>
        <CardPicker
          title={t.vote.moodQuestion}
          suit="mood"
          cards={moodCards}
          selected={mood}
          onSelect={setMood}
        />
        <CardPicker
          title={t.vote.futureQuestion}
          suit="future"
          cards={futureCards}
          selected={future}
          onSelect={setFuture}
        />
      </BottomSheet>
    </>
  );
};

export default VotePanel;
