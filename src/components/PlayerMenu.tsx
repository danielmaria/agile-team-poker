import React, { useState } from "react";
import {
  Avatar,
  Box,
  ButtonBase,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import AssessmentIcon from "@mui/icons-material/Assessment";
import HelpIcon from "@mui/icons-material/Help";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import type { ClosedRound } from "../game/report";
import type { Player, Round } from "../game/types";
import { getAvatarImage } from "../helpers/avatarHelper";
import { colors } from "../theme";
import BottomSheet from "./BottomSheet";
import HowToPlay from "./HowToPlay";
import ReportGenerator from "./ReportGenerator";
import { Language, languages, useI18n } from "../i18n";

export interface MenuAction {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface PlayerMenuProps {
  /** Who is looking at the screen; missing before the login. */
  player?: { name: string; avatar: string };
  /** A line under the name, such as the player's role. */
  subtitle?: string;
  /** Listed before the items every screen has. */
  actions?: MenuAction[];
  /** Listed after them. */
  exits?: MenuAction[];
  /** Only inside a room; enables the report. */
  game?: {
    rounds: Round[];
    players: Player[];
    loadRounds: (rounds: Round[]) => Promise<ClosedRound[]>;
  };
}

/** The app's only menu: a burger button near the top right of every screen. */
const PlayerMenu: React.FC<PlayerMenuProps> = ({
  player,
  subtitle,
  actions = [],
  exits = [],
  game,
}) => {
  const { t, language, setLanguage } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [dialog, setDialog] = useState<"report" | "help">();
  const closeDialog = () => setDialog(undefined);

  const hasReport = game?.rounds.some((round) => round.status === "closed");
  const items: MenuAction[] = [
    ...actions,
    ...(hasReport
      ? [
          {
            label: t.menu.report,
            icon: <AssessmentIcon />,
            onClick: () => setDialog("report"),
          },
        ]
      : []),
    {
      label: t.menu.help,
      icon: <HelpIcon />,
      onClick: () => setDialog("help"),
    },
    ...exits,
  ];

  return (
    <>
      <IconButton
        aria-label={t.menu.title}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        sx={{
          width: 46,
          height: 46,
          color: colors.ivory,
          backgroundColor: colors.wood,
          border: `2px solid ${colors.brass}`,
          boxShadow: "0 3px 8px rgb(0 0 0 / 50%)",
          "&:hover": { backgroundColor: colors.wood },
        }}
      >
        <MenuIcon />
      </IconButton>

      <BottomSheet open={isOpen} title={t.menu.title} onClose={() => setIsOpen(false)}>
        {player && (
          <Box display="flex" alignItems="center" gap={1.5} mb={1.5}>
            <Avatar
              alt=""
              src={player.avatar ? getAvatarImage(player.avatar) : undefined}
              sx={{
                width: 56,
                height: 56,
                backgroundColor: colors.ivory,
                color: colors.felt,
              }}
            >
              <PersonIcon />
            </Avatar>
            <Box minWidth={0}>
              <Typography variant="h6" sx={{ overflowWrap: "anywhere" }}>
                {player.name}
              </Typography>
              {subtitle && (
                <Typography variant="body2" color="text.secondary">
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Box>
        )}
        <Box display="flex" flexDirection="column" gap={1}>
          {items.map((item) => (
            <ButtonBase
              key={item.label}
              onClick={() => {
                setIsOpen(false);
                item.onClick();
              }}
              sx={{
                justifyContent: "flex-start",
                gap: 2,
                minHeight: 52,
                px: 2,
                borderRadius: "10px",
                backgroundColor: colors.ivory,
                color: colors.ink,
                fontWeight: 700,
                fontSize: "1rem",
                "&.Mui-focusVisible": { outline: `3px solid ${colors.brass}` },
              }}
            >
              <Box display="flex" color={colors.felt}>
                {item.icon}
              </Box>
              {item.label}
            </ButtonBase>
          ))}
        </Box>
        <TextField
          select
          SelectProps={{ native: true }}
          id="language"
          label={t.menu.language}
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          fullWidth
          margin="normal"
        >
          {Object.entries(languages).map(([code, { name }]) => (
            <Box component="option" key={code} value={code} color={colors.ink}>
              {name}
            </Box>
          ))}
        </TextField>
      </BottomSheet>

      {dialog === "help" && <HowToPlay onClose={closeDialog} />}
      {dialog === "report" && game && (
        <ReportGenerator {...game} onClose={closeDialog} />
      )}
    </>
  );
};

export default PlayerMenu;
