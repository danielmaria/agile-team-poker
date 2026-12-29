import React, { useEffect, useState } from "react";
import {
  IconButton,
  Dialog,
  DialogContent,
  Typography,
  Box,
  DialogActions,
  Button,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import SubjectImage from "./SubjectImage";
import subject1 from "../assets/subjects/1-organization.jpg";
import subject2 from "../assets/subjects/2-good-delivers.jpg";
import subject3 from "../assets/subjects/3-good-quality.svg";
import subject4 from "../assets/subjects/4-great-collaboration.jpg";
import subject5 from "../assets/subjects/5-adaptability.jpg";
import subject6 from "../assets/subjects/6-clear-activities.jpg";
import subject7 from "../assets/subjects/7-roles.svg";
import subject8 from "../assets/subjects/8-simplicity.svg";
import subject9 from "../assets/subjects/9-knowledge-exchange.jpg";
import subject10 from "../assets/subjects/10-modern-development.jpg";
import subject11 from "../assets/subjects/11-communication.jpg";
import subject12 from "../assets/subjects/12-continuously-improvin.jpg";
import subject13 from "../assets/subjects/13-self-organization.jpg";
import subject14 from "../assets/subjects/14-good-synergy.jpg";
import subject15 from "../assets/subjects/15-good-env.jpg";
import subject16 from "../assets/subjects/16-training.svg";
import subject17 from "../assets/subjects/17-safe-environment.jpg";
import subject18 from "../assets/subjects/18-technical-skills.jpg";
import subject19 from "../assets/subjects/19-business-domain.jpg";
import subject20 from "../assets/subjects/20-multidisciplinary-skills.svg";
import { useI18n } from "../i18n";

interface SubjectInfoButtonProps {
  subjectId: number;
}

const images: Record<number, string> = {
  1: subject1,
  2: subject2,
  3: subject3,
  4: subject4,
  5: subject5,
  6: subject6,
  7: subject7,
  8: subject8,
  9: subject9,
  10: subject10,
  11: subject11,
  12: subject12,
  13: subject13,
  14: subject14,
  15: subject15,
  16: subject16,
  17: subject17,
  18: subject18,
  19: subject19,
  20: subject20,
};

const SubjectInfoButton: React.FC<SubjectInfoButtonProps> = ({ subjectId }) => {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const { t } = useI18n();
  const subject = t.subjects[subjectId];
  const imageUrl = images[subjectId];

  // Fetched as soon as the topic is on the table, so it is there when asked for.
  useEffect(() => {
    new Image().src = imageUrl;
  }, [imageUrl]);

  return (
    <>
      <IconButton
        aria-label={t.topic.about}
        color="inherit"
        onClick={handleClickOpen}
      >
        <InfoIcon />
      </IconButton>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogContent>
          {imageUrl && (
            <Box textAlign="center" mb={2}>
              <SubjectImage
                key={imageUrl}
                src={imageUrl}
                alt={
                  imageUrl.includes(".svg")
                    ? subject.name
                    : `${subject.name}. ${t.topic.imageCredit}`
                }
              />
              <Typography variant="subtitle1">{subject.area}</Typography>
            </Box>
          )}
          <Typography>{subject.description}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>{t.common.close}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default SubjectInfoButton;
