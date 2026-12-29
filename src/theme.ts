import { createTheme } from "@mui/material/styles";

/** Colors of the card room: felt, wood, brass and card stock. */
export const colors = {
  felt: "#14603f",
  feltDark: "#0b2a1e",
  panel: "#11271e",
  wood: "#5b3418",
  brass: "#f2c14e",
  ivory: "#fbf6e9",
  ink: "#20231f",
  red: "#a52a2a",
};

const serif = 'Georgia, "Iowan Old Style", "Times New Roman", serif';

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: colors.brass, contrastText: "#241a06" },
    secondary: { main: "#ffb4a2" },
    success: { main: "#7fd18b" },
    background: { default: colors.feltDark, paper: colors.panel },
  },
  shape: { borderRadius: 10 },
  typography: {
    h5: { fontFamily: serif, fontWeight: 700 },
    h6: { fontFamily: serif, fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { textTransform: "none", fontWeight: 700 } },
    },
    MuiToggleButton: { styleOverrides: { root: { textTransform: "none" } } },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: `linear-gradient(180deg, #17412f, ${colors.panel} 60%)`,
          border: `6px solid ${colors.wood}`,
          boxShadow:
            "0 0 0 2px rgb(242 193 78 / 55%), 0 16px 40px rgb(0 0 0 / 55%)",
          borderRadius: 20,
        },
        paperFullScreen: { borderRadius: 0 },
      },
    },
    MuiDialogTitle: {
      styleOverrides: { root: { fontFamily: serif, fontWeight: 700 } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: `linear-gradient(180deg, #6d4020, ${colors.wood})`,
          color: colors.ivory,
          borderBottom: `2px solid ${colors.brass}`,
        },
      },
    },
  },
});
