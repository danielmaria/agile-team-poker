import React, { useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { colors } from "../theme";
import { useI18n } from "../i18n";

interface SubjectImageProps {
  src: string;
  alt: string;
}

/**
 * A topic's illustration. It keeps its place while loading, so the text below
 * doesn't jump, and says so when the picture can't be fetched.
 */
const SubjectImage: React.FC<SubjectImageProps> = ({ src, alt }) => {
  const { t } = useI18n();
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    "loading"
  );

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "min(35vh, 260px)",
        overflow: "hidden",
        borderRadius: "12px",
        // The illustrations on white need the white box; our drawings bring their own frame.
        backgroundColor:
          status === "loaded" && src.includes(".svg") ? "transparent" : "#fff",
        color: colors.ink,
      }}
    >
      {status === "loading" && (
        <CircularProgress
          aria-label={t.topic.loadingPicture}
          sx={{ position: "absolute", color: colors.felt }}
        />
      )}
      {status === "failed" ? (
        <Typography variant="body2" sx={{ px: 2 }}>
          {t.topic.pictureFailed}
        </Typography>
      ) : (
        <Box
          component="img"
          src={src}
          alt={alt}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: status === "loaded" ? 1 : 0,
          }}
        />
      )}
    </Box>
  );
};

export default SubjectImage;
