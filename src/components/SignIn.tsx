import React, { useState } from "react";
import { Alert, Box, Button, Typography } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import CenteredPage from "./CenteredPage";
import { AuthService } from "../services/AuthService";
import logo from "../assets/logo.svg";
import { useCards } from "../helpers/cardHelper";
import PlayingCard from "./PlayingCard";
import { ErrorKey, useI18n } from "../i18n";

const CANCELLED = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];

const SignIn: React.FC<{ onPractise: () => void }> = ({ onPractise }) => {
  const { t } = useI18n();
  const { moodCards, futureCards } = useCards();
  const hand = [
    { card: moodCards[0], tilt: -14, drop: 10 },
    { card: futureCards[0], tilt: 0, drop: 0 },
    { card: moodCards[1], tilt: 14, drop: 10 },
  ];
  const [error, setError] = useState<ErrorKey>();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setError(undefined);
    setIsLoading(true);
    try {
      await AuthService.signInWithGoogle();
    } catch (err: any) {
      if (err?.code === "auth/popup-blocked") {
        setError("popupBlocked");
      } else if (!CANCELLED.includes(err?.code)) {
        console.error("Sign-in failed:", err);
        setError("signInFailed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CenteredPage>
      <Box aria-hidden display="flex" justifyContent="center" mb={2.5}>
        {hand.map(({ card, tilt, drop }) => (
          <Box
            key={card.icon}
            sx={{
              mx: -0.5,
              transform: `translateY(${drop}px) rotate(${tilt}deg)`,
            }}
          >
            <PlayingCard face={card} width={64} />
          </Box>
        ))}
      </Box>
      <Box component="img" src={logo} alt="" sx={{ width: "4em" }} />
      <Typography variant="h5" component="h1" mb={1}>
        Agile Team Poker
      </Typography>
      <Typography variant="body2" mb={3}>
        {t.signIn.tagline}
      </Typography>
      <Button
        variant="outlined"
        size="large"
        fullWidth
        sx={{ minHeight: 48 }}
        onClick={onPractise}
      >
        {t.signIn.practise}
      </Button>
      <Typography variant="caption" component="p" mt={0.5} mb={2}>
        {t.signIn.practiseNote}
      </Typography>
      <Button
        variant="contained"
        size="large"
        fullWidth
        sx={{ minHeight: 48 }}
        startIcon={<GoogleIcon />}
        onClick={handleSignIn}
        disabled={isLoading}
      >
        {t.signIn.google}
      </Button>
      <Typography variant="caption" component="p" mt={2}>
        {t.signIn.privacy}
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mt: 2, textAlign: "left" }}>
          {t.errors[error]}
        </Alert>
      )}
    </CenteredPage>
  );
};

export default SignIn;
