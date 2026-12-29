import React, { useState } from "react";
import {
  Box,
  Button,
  ButtonBase,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { PastRoom } from "../game/types";
import { colors } from "../theme";
import Suit from "./Suit";
import { Messages, useI18n } from "../i18n";

/** What to call a room in the list; many have no name. */
const roomTitle = (room: PastRoom, t: Messages) =>
  room.name || t.pastRooms.untitled(room.id.slice(0, 4));

interface PastRoomsProps {
  rooms: PastRoom[];
  disabled: boolean;
  onOpen: (room: PastRoom) => void;
  onForget: (room: PastRoom) => void;
}

/** The rooms the player can walk back into. */
const PastRooms: React.FC<PastRoomsProps> = ({
  rooms,
  disabled,
  onOpen,
  onForget,
}) => {
  const { t, language } = useI18n();
  const [toForget, setToForget] = useState<PastRoom>();

  return (
    <>
      <Box
        component="ul"
        aria-label={t.lobby.yourRooms}
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "flex",
          flexDirection: "column",
          gap: 1,
          maxHeight: 260,
          overflowY: "auto",
        }}
      >
        {rooms.map((room) => (
          <Box
            component="li"
            key={room.id}
            sx={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              borderRadius: "10px",
              backgroundColor: colors.ivory,
              color: colors.ink,
            }}
          >
            <ButtonBase
              disabled={disabled}
              onClick={() => onOpen(room)}
              sx={{
                flexGrow: 1,
                minWidth: 0,
                minHeight: 56,
                gap: 1.5,
                px: 1.5,
                justifyContent: "flex-start",
                textAlign: "left",
                borderRadius: "10px",
                "&.Mui-focusVisible": { outline: `3px solid ${colors.brass}` },
              }}
            >
              <Box aria-hidden fontSize="1.5rem" color={colors.red}>
                <Suit suit={room.organizer ? "future" : "mood"} />
              </Box>
              <Box minWidth={0}>
                <Typography fontWeight={700} noWrap>
                  {roomTitle(room, t)}
                </Typography>
                <Typography variant="caption" component="p">
                  {room.organizer ? t.common.organizer : t.common.player} ·{" "}
                  {new Date(room.playedAt).toLocaleDateString(language)}
                </Typography>
              </Box>
            </ButtonBase>
            <IconButton
              aria-label={t.pastRooms.remove(roomTitle(room, t))}
              color="inherit"
              onClick={() => setToForget(room)}
              sx={{ width: 44, height: 44, mr: 0.5 }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        ))}
      </Box>

      <Dialog open={Boolean(toForget)} onClose={() => setToForget(undefined)}>
        <DialogTitle>{t.pastRooms.confirmTitle}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t.pastRooms.confirmText}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setToForget(undefined)}>{t.pastRooms.keep}</Button>
          <Button
            variant="contained"
            onClick={() => {
              if (toForget) onForget(toForget);
              setToForget(undefined);
            }}
          >
            {t.pastRooms.confirm}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PastRooms;
