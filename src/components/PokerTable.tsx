import React from "react";
import { Avatar, Badge, Box, Typography } from "@mui/material";
import type { Player, Round, Votes } from "../game/types";
import { getAvatarImage } from "../helpers/avatarHelper";
import { useCards } from "../helpers/cardHelper";
import { colors } from "../theme";
import PlayingCard from "./PlayingCard";
import { useI18n } from "../i18n";

interface PokerTableProps {
  uid: string;
  players: Player[];
  votedUids: string[];
  /** Only the player's own vote until the round is closed. */
  votes: Votes;
  currentRound?: Round;
  /** What lies in the middle of the table. */
  children: React.ReactNode;
}

/** The players sitting around a felt table, each with their cards in front. */
const PokerTable: React.FC<PokerTableProps> = ({
  uid,
  players,
  votedUids,
  votes,
  currentRound,
  children,
}) => {
  const { t } = useI18n();
  const { getMoodCard, getFutureCard } = useCards();
  const getStatus = (hasVoted: boolean) => {
    if (!currentRound) return t.table.ready;
    if (currentRound.status === "closed") return t.table.didNotPlay;
    return hasVoted ? t.table.played : t.table.choosing;
  };

  const renderSeat = (player: Player) => {
    const vote = votes[player.uid];
    const hasVoted = votedUids.includes(player.uid);
    const isYou = player.uid === uid;

    return (
      <Box
        component="li"
        key={player.uid}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: "2px", sm: 0.5 },
          flex: "0 1 104px",
          minWidth: 88,
          textAlign: "center",
        }}
      >
        <Badge
          color="success"
          badgeContent="✓"
          overlap="circular"
          invisible={!hasVoted}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Avatar
            alt=""
            src={getAvatarImage(player.avatar)}
            sx={{
              width: { xs: 40, sm: 48 },
              height: { xs: 40, sm: 48 },
              backgroundColor: colors.ivory,
              border: "2px solid",
              borderColor: isYou ? colors.brass : "rgb(0 0 0 / 35%)",
              boxShadow: "0 3px 6px rgb(0 0 0 / 40%)",
            }}
          />
        </Badge>
        <Typography
          variant="body2"
          sx={{
            maxWidth: "100%",
            overflowWrap: "anywhere",
            lineHeight: 1.2,
            fontWeight: 700,
          }}
        >
          {player.name}
          {isYou && ` ${t.table.you}`}
        </Typography>
        {currentRound && (
          <Box display="flex" gap="4px">
            {vote ? (
              <>
                <PlayingCard face={getMoodCard(vote.mood)} />
                <PlayingCard face={getFutureCard(vote.future)} />
              </>
            ) : (
              <>
                <PlayingCard empty={!hasVoted} />
                <PlayingCard empty={!hasVoted} />
              </>
            )}
          </Box>
        )}
        {!vote && (
          <Typography variant="caption" sx={{ opacity: 0.85, lineHeight: 1.2 }}>
            {getStatus(hasVoted)}
          </Typography>
        )}
      </Box>
    );
  };

  // Half of the table sits across, and you always sit on the near side.
  const others = players.filter((player) => player.uid !== uid);
  const across = others.slice(0, Math.ceil(others.length / 2));
  const near = [
    ...others.slice(across.length),
    ...players.filter((player) => player.uid === uid),
  ];
  const sideSx = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: { xs: 0.5, sm: 2 },
    listStyle: "none",
    m: 0,
    p: 0,
  } as const;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: { xs: 1, sm: 2 },
        flexGrow: 1,
        px: { xs: 0.5, sm: 3 },
        py: { xs: 1, sm: 2 },
        color: colors.ivory,
        border: { xs: "6px solid", sm: "14px solid" },
        borderColor: colors.wood,
        borderRadius: { xs: "32px", sm: "120px" },
        background: `radial-gradient(ellipse at center, #1d7a52, ${colors.felt} 55%, #0f4a31)`,
        boxShadow: `0 0 0 2px rgb(242 193 78 / 55%), inset 0 0 0 2px rgb(242 193 78 / 30%), inset 0 8px 30px rgb(0 0 0 / 45%), 0 10px 30px rgb(0 0 0 / 45%)`,
      }}
    >
      <Box
        component="ul"
        aria-label={t.table.across}
        // Keeps the seats clear of the menu in the corner.
        sx={{ ...sideSx, px: { xs: "40px", sm: 4 }, minHeight: 40 }}
      >
        {across.map(renderSeat)}
      </Box>
      {children}
      <Box component="ul" aria-label={t.table.yourSide} sx={sideSx}>
        {near.map(renderSeat)}
      </Box>
    </Box>
  );
};

export default PokerTable;
