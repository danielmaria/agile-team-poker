import React from "react";
import { Avatar, Box, ButtonBase, TextField, Typography } from "@mui/material";
import { avatarKeys, getAvatarImage } from "../helpers/avatarHelper";
import { colors } from "../theme";
import { useI18n } from "../i18n";

export const MAX_NAME_LENGTH = 40; // also enforced by firestore.rules

interface SeatPickerProps {
  name: string;
  avatar: string;
  onName: (name: string) => void;
  onAvatar: (avatar: string) => void;
}

/** The name and avatar the player sits down with. */
const SeatPicker: React.FC<SeatPickerProps> = ({
  name,
  avatar,
  onName,
  onAvatar,
}) => {
  const { t } = useI18n();

  return (
  <Box>
    <TextField
      label={t.seat.name}
      required
      fullWidth
      value={name}
      onChange={(e) => onName(e.target.value)}
      inputProps={{ maxLength: MAX_NAME_LENGTH }}
      helperText={t.seat.nameHelp}
      margin="normal"
    />
    <Typography pt={1} pb={1.5}>
      {t.seat.selectAvatar}
    </Typography>
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 1.5,
        justifyItems: "center",
      }}
    >
      {avatarKeys.map((avatarKey, index) => (
        <ButtonBase
          key={avatarKey}
          aria-label={t.seat.avatar(index + 1)}
          aria-pressed={avatar === avatarKey}
          onClick={() => onAvatar(avatarKey)}
          sx={{
            borderRadius: "50%",
            border: "3px solid",
            borderColor: avatar === avatarKey ? colors.brass : "transparent",
          }}
        >
          <Avatar
            alt=""
            src={getAvatarImage(avatarKey)}
            sx={{ width: 56, height: 56 }}
          />
        </ButtonBase>
      ))}
    </Box>
  </Box>
  );
};

export default SeatPicker;
