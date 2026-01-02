/** @format */

import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0E0F14",
      paper: "#111318",
    },
    primary: {
      main: "#7C7CFF",
    },
    secondary: {
      main: "#0E0F14",
    },
    text: {
      primary: "#E5E7EB",
      secondary: "gray",
    },
    divider: "#23262F",
    action: {
      hover: "#1C1F2A",
      selected: "gray",
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
