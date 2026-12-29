import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from "@mui/material";
import { subjectIds } from "../game/subjects";
import type { Round, ShowSnackbar } from "../game/types";
import BottomSheet from "./BottomSheet";
import { useI18n } from "../i18n";

interface RoundsControlProps {
  rounds: Round[];
  currentRound?: Round;
  /** Players who haven't voted in the current round. */
  missingVotes: number;
  onStart: (subjectId: number) => Promise<void>;
  /** Closes the current round. */
  onReveal: () => Promise<void>;
  showSnackbar: ShowSnackbar;
}

/** The organizer's action: start a round, or close the one that is open. */
const RoundsControl: React.FC<RoundsControlProps> = ({
  rounds,
  currentRound,
  missingVotes,
  onStart,
  onReveal,
  showSnackbar,
}) => {
  const { t } = useI18n();
  const [isListOpen, setIsListOpen] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isRoundOpen = currentRound?.status === "open";
  const playedSubjects = rounds.map((round) => round.subjectId);

  const handleStart = async (subjectId: number) => {
    setIsLoading(true);
    try {
      await onStart(subjectId);
      setIsListOpen(false);
    } catch (error) {
      console.error("Failed to start the round:", error);
      showSnackbar(t.rounds.startFailed, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = async () => {
    if (!currentRound) return;
    setIsConfirming(false);
    setIsLoading(true);
    try {
      await onReveal();
    } catch (error) {
      console.error("Failed to close the round:", error);
      showSnackbar(t.rounds.closeFailed, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isRoundOpen ? (
        <Button
          variant={missingVotes ? "outlined" : "contained"}
          size="large"
          fullWidth
          disabled={isLoading}
          onClick={missingVotes ? () => setIsConfirming(true) : handleClose}
          sx={{ minHeight: 48, px: 1, whiteSpace: "nowrap" }}
        >
          {t.rounds.reveal}
        </Button>
      ) : (
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={() => setIsListOpen(true)}
          sx={{ minHeight: 48 }}
        >
          {t.rounds.choose}
        </Button>
      )}

      <Dialog
        open={isConfirming && isRoundOpen}
        onClose={() => setIsConfirming(false)}
      >
        <DialogTitle>{t.rounds.confirmTitle}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t.rounds.confirmText(missingVotes)}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsConfirming(false)}>{t.rounds.keepWaiting}</Button>
          <Button variant="contained" onClick={handleClose}>
            {t.rounds.confirm}
          </Button>
        </DialogActions>
      </Dialog>

      <BottomSheet
        open={isListOpen && !isRoundOpen}
        title={t.rounds.choose}
        onClose={() => setIsListOpen(false)}
      >
        {subjectIds.map((id) => {
          const subject = t.subjects[id];
          const wasPlayed = playedSubjects.includes(id);

          return (
            <Box
              key={id}
              display="flex"
              alignItems="center"
              gap={2}
              py={1.5}
              borderTop={1}
              borderColor="divider"
            >
              <Box flexGrow={1} minWidth={0}>
                <Typography variant="caption" color="text.secondary">
                  {id}. {subject.area}
                  {wasPlayed && ` · ${t.rounds.wasPlayed}`}
                </Typography>
                <Typography variant="body2">{subject.name}</Typography>
              </Box>
              <Button
                variant={wasPlayed ? "outlined" : "contained"}
                disabled={isLoading}
                aria-label={
                  wasPlayed
                    ? t.rounds.restartTopic(id)
                    : t.rounds.startTopic(id)
                }
                onClick={() => handleStart(id)}
                sx={{ flexShrink: 0, minWidth: 92, minHeight: 44 }}
              >
                {wasPlayed ? t.rounds.restart : t.rounds.start}
              </Button>
            </Box>
          );
        })}
      </BottomSheet>
    </>
  );
};

export default RoundsControl;
