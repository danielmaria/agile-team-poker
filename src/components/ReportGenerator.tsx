import React, { useState, useEffect } from "react";
import {
  ButtonBase,
  Dialog,
  DialogActions,
  DialogTitle,
  DialogContent,
  Collapse,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

import { buildReport, ClosedRound, SubjectReport } from "../game/report";
import type { Player, Round } from "../game/types";
import { CardInfo, useCards } from "../helpers/cardHelper";
import { colors } from "../theme";
import PlayingCard from "./PlayingCard";
import ResultArrow from "./ResultArrow";
import { useI18n } from "../i18n";

interface ReportGeneratorProps {
  rounds: Round[];
  /** The closed rounds with their votes. Must be stable. */
  loadRounds: (rounds: Round[]) => Promise<ClosedRound[]>;
  players: Player[];
  onClose: () => void;
}

interface PercentagesProps<T extends string> {
  title: string;
  cards: CardInfo<T>[];
  values: Record<T, number>;
}

const Percentages = <T extends string>({
  title,
  cards,
  values,
}: PercentagesProps<T>) => (
  <Box mb={1.5}>
    <Typography variant="subtitle2">{title}</Typography>
    {cards.map(({ value, label }) => (
      <Box key={value} display="flex" justifyContent="space-between">
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2">{values[value].toFixed(0)}%</Typography>
      </Box>
    ))}
  </Box>
);

const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  rounds,
  loadRounds,
  players,
  onClose,
}) => {
  const { t } = useI18n();
  const { moodCards, futureCards, getMoodCard, getFutureCard } = useCards();
  const [report, setReport] = useState<SubjectReport[]>();
  const [error, setError] = useState(false);
  const [expandedSubject, setExpandedSubject] = useState<number | null>(null);

  const theme = useTheme();
  const isPhone = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    let isCurrent = true;
    loadRounds(rounds).then(
      (closedRounds) => {
        if (!isCurrent) return;
        setReport(buildReport(closedRounds));
        setError(false);
      },
      (err) => {
        console.error("Failed to load the report:", err);
        if (isCurrent) setError(true);
      }
    );
    return () => {
      isCurrent = false;
    };
  }, [loadRounds, rounds]);

  const playerName = (uid: string) =>
    players.find((player) => player.uid === uid)?.name || t.report.unknownPlayer;

  const toggleSubject = (subjectId: number) => {
    setExpandedSubject(expandedSubject === subjectId ? null : subjectId);
  };

  return (
    <Dialog
      open={true}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isPhone}
    >
      <DialogTitle>{t.menu.report}</DialogTitle>
      <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
        {error && (
          <Typography color="error">{t.report.failed}</Typography>
        )}
        {!error && !report && <Typography>{t.report.loading}</Typography>}
        {report?.length === 0 && (
          <Typography>{t.report.empty}</Typography>
        )}
        {report?.map((subject) => {
          const { subjectId, topMood, topFuture } = subject;
          const isExpanded = expandedSubject === subjectId;
          return (
            <Box
              key={subjectId}
              mb={1.5}
              borderRadius={2}
              sx={{
                backgroundColor: colors.ivory,
                color: colors.ink,
                "& .MuiTableCell-root": {
                  color: "inherit",
                  borderColor: "rgb(0 0 0 / 15%)",
                },
              }}
            >
              <ButtonBase
                aria-expanded={isExpanded}
                onClick={() => toggleSubject(subjectId)}
                sx={{
                  display: "flex",
                  gap: 1.5,
                  width: "100%",
                  minHeight: 56,
                  p: 1.5,
                  textAlign: "left",
                }}
              >
                <ResultArrow mood={topMood} future={topFuture} />
                <Box flexGrow={1} minWidth={0}>
                  <Typography component="h3">
                    {t.subjects[subjectId]?.name}
                  </Typography>
                  {subject.needsAttention && (
                    <Typography variant="body2" sx={{ color: colors.red }}>
                      {t.report.warning}
                    </Typography>
                  )}
                </Box>
                {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </ButtonBase>
              <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0, 1fr)",
                      sm: "repeat(2, minmax(0, 1fr))",
                    },
                    gap: 2,
                    px: 1.5,
                    pb: 1.5,
                  }}
                >
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>{t.report.name}</TableCell>
                        <TableCell>{t.common.mood}</TableCell>
                        <TableCell>{t.common.future}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {Object.entries(subject.votes).map(([uid, vote]) => {
                        const mood = getMoodCard(vote.mood);
                        const future = getFutureCard(vote.future);
                        return (
                          <TableRow key={uid}>
                            <TableCell sx={{ overflowWrap: "anywhere" }}>
                              {playerName(uid)}
                            </TableCell>
                            <TableCell>
                              <PlayingCard face={mood} hideLabel width={32} />
                            </TableCell>
                            <TableCell>
                              <PlayingCard face={future} hideLabel width={32} />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                  <Box>
                    <Percentages
                      title={t.common.mood}
                      cards={moodCards}
                      values={subject.moodPercentages}
                    />
                    <Percentages
                      title={t.common.future}
                      cards={futureCards}
                      values={subject.futurePercentages}
                    />
                  </Box>
                </Box>
              </Collapse>
            </Box>
          );
        })}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t.common.close}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReportGenerator;
