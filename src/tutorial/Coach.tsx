import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import ResultArrow from "../components/ResultArrow";
import { explainResult } from "../game/practice";
import type { SubjectReport } from "../game/report";
import { colors } from "../theme";
import { useI18n } from "../i18n";

export type Phase = "start" | "choose" | "waiting" | "reveal" | "result";

interface CoachProps {
  phase: Phase;
  /** Of the round just closed; missing if nobody played in it. */
  result?: SubjectReport;
  isFirstRound: boolean;
}

/** The voice that explains the game while you play it. */
const Coach: React.FC<CoachProps> = ({ phase, result, isFirstRound }) => {
  const { t } = useI18n();
  // Hiding lasts until the next message, so that none is missed.
  const [hiddenPhase, setHiddenPhase] = useState<Phase>();
  const isHidden = hiddenPhase === phase;
  const explanation = result && explainResult(result, t);
  const title = phase === "result" ? t.coach.result : t.coach[phase].title;

  return (
    <Box
      // A new message starts at its top, not where the last one was scrolled.
      key={phase}
      role="status"
      sx={{
        maxHeight: { xs: "30dvh", md: "none" },
        overflowY: "auto",
        mb: 1,
        px: 1.5,
        py: 1,
        borderRadius: "10px",
        backgroundColor: colors.ivory,
        color: colors.ink,
        borderLeft: `6px solid ${colors.brass}`,
      }}
    >
      <Box display="flex" alignItems="center" gap={1}>
        {phase === "result" && result && (
          <ResultArrow
            mood={result.topMood}
            future={result.topFuture}
            size={32}
          />
        )}
        <Typography component="h2" variant="h6" fontSize="1rem" flexGrow={1}>
          {title}
        </Typography>
        {phase === "result" && (
          <Button
            color="inherit"
            aria-expanded={!isHidden}
            onClick={() => setHiddenPhase(isHidden ? undefined : phase)}
            sx={{ minHeight: 44, my: -0.5, textDecoration: "underline" }}
          >
            {isHidden ? t.coach.explain : t.coach.seeCards}
          </Button>
        )}
      </Box>

      {phase !== "result" && (
        <Typography variant="body2">{t.coach[phase].text}</Typography>
      )}
      {phase === "result" && !isHidden && (
        <>
          {explanation ? (
            [explanation.mood, explanation.future, explanation.verdict].map(
              (line) => (
                <Typography key={line} variant="body2" mt={0.5}>
                  {line}
                </Typography>
              )
            )
          ) : (
            <Typography variant="body2">
              {t.coach.nobodyPlayed}
            </Typography>
          )}
          <Typography variant="body2" mt={0.5} fontWeight={700}>
            {isFirstRound ? t.coach.afterFirst : t.coach.afterNext}
          </Typography>
        </>
      )}
    </Box>
  );
};

export default Coach;
