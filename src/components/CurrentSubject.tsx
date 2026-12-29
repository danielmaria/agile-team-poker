import React from "react";
import { Box, Button, Typography } from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import type { Round } from "../game/types";
import { colors } from "../theme";
import SubjectInfoButton from "./SubjectInfoButton";
import Timer from "./Timer";
import { useI18n } from "../i18n";

interface CurrentSubjectProps {
  round?: Round;
  isOrganizer: boolean;
  playerCount: number;
  voteCount: number;
  /** Replaces the hint shown before the first topic. */
  idleHint?: { title: string; text: string };
  /** Offered to the organizer before the first topic. */
  onInvite?: () => void;
}

/** The topic card in the middle of the table. */
const CurrentSubject: React.FC<CurrentSubjectProps> = ({
  round,
  isOrganizer,
  playerCount,
  voteCount,
  idleHint,
  onInvite,
}) => {
  const { t } = useI18n();
  const subject = round && t.subjects[round.subjectId];
  const cardSx = {
    width: "100%",
    maxWidth: 440,
    mx: "auto",
    boxSizing: "border-box",
    textAlign: "center",
    px: 2,
    py: { xs: 0.75, sm: 1.5 },
    borderRadius: "12px",
  } as const;

  if (!round || !subject) {
    const hint =
      idleHint ??
      (isOrganizer
        ? {
            title: t.topic.inviteTitle,
            text: t.topic.inviteText,
          }
        : {
            title: t.topic.waitingTitle,
            text: t.topic.waitingText,
          });
    return (
      <Box sx={{ ...cardSx, border: "2px dashed rgb(255 255 255 / 40%)" }}>
        <Typography variant="h6" component="h1">
          {hint.title}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.85 }}>
          {hint.text}
        </Typography>
        {onInvite && isOrganizer && (
          <Button
            variant="outlined"
            startIcon={<ShareIcon />}
            onClick={onInvite}
            sx={{ mt: 1.5, minHeight: 44 }}
          >
            {t.common.invite}
          </Button>
        )}
      </Box>
    );
  }

  const isOpen = round.status === "open";

  return (
    <Box
      sx={{
        ...cardSx,
        backgroundColor: colors.ivory,
        color: colors.ink,
        boxShadow: "0 6px 16px rgb(0 0 0 / 45%)",
      }}
    >
      <Typography
        variant="subtitle2"
        component="div"
        sx={{ color: isOpen ? colors.felt : colors.red }}
      >
        {isOpen ? (
          <>
            {t.topic.roundOpen} · <Timer timerStart={round.startedAt} />
          </>
        ) : (
          t.topic.roundClosed
        )}
      </Typography>
      <Typography
        component="h1"
        variant="h6"
        sx={{ fontSize: { xs: "1.05rem", sm: "1.35rem" }, lineHeight: 1.3 }}
      >
        {subject.name}
        <SubjectInfoButton subjectId={round.subjectId} />
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.8 }}>
        {isOpen
          ? t.topic.votes(voteCount, playerCount)
          : t.topic.discuss}
      </Typography>
    </Box>
  );
};

export default CurrentSubject;
