import { createTheme } from "@mui/material/styles";

// Fonts are bundled with the site (see the @fontsource-variable imports in index.js)
const bodyFont = '"Inter Variable", "Helvetica", "Arial", sans-serif';
const headingFont = '"Space Grotesk Variable", "Inter Variable", "Helvetica", sans-serif';
const heading = { fontFamily: headingFont, letterSpacing: "-0.02em" };

// Dark: "Cyberpunk Dev" - near-black with a violet accent
const darkPalette = {
  mode: "dark",
  primary: {
    main: "#8A2BE2", // BlueViolet
    light: "#D946EF", // Magenta-purple for hover
    dark: "#6B1FB0",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#D946EF",
    light: "#F059FF",
    dark: "#B835D0",
  },
  background: {
    default: "#050505", // Almost pure black
    paper: "#121212", // Cards/sections
    header: "#050505",
  },
  text: {
    primary: "#F3F4F6", // Off-white
    secondary: "#9CA3AF", // Cool grey
    disabled: "#6B7280",
  },
  // Custom keys (not MUI built-ins), read as theme.palette.<key>
  headingGradient: { start: "#8800FF", middle: "#7461B3", end: "#8800FF" },
  sectionTint: "rgba(136, 0, 255, 0.05)", // faint purple band behind sections
  headerBorder: "grey",
  heroGlow:
    "radial-gradient(ellipse 55% 45% at 35% 45%, rgba(138, 43, 226, 0.28), transparent 70%), radial-gradient(ellipse 45% 35% at 75% 30%, rgba(217, 70, 239, 0.12), transparent 70%)",
  tag: {
    bg: "rgba(138, 43, 226, 0.12)",
    border: "rgba(138, 43, 226, 0.35)",
    text: "#C4A1F5", // light violet: readable on near-black
  },
};

const darkShadows = {
  card: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
  popover: "0 2px 8px rgba(0, 0, 0, 0.3)",
  icon: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))", // CSS filter
};

// Light: "Lavender Paper" - soft violet-tinted white with the same accent family
const lightPalette = {
  mode: "light",
  primary: {
    main: "#7C3AED", // Violet 600: readable on white
    light: "#A78BFA",
    dark: "#5B21B6",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#C026D3",
    light: "#E879F9",
    dark: "#A21CAF",
  },
  background: {
    default: "#F7F5FB", // Lavender-tinted off-white
    paper: "#FFFFFF", // White cards
    header: "#FFFFFF",
  },
  text: {
    primary: "#1E1B2E", // Deep ink with a violet tint
    secondary: "#5B5670",
    disabled: "#9A96AB",
  },
  divider: "rgba(76, 29, 149, 0.12)",
  action: {
    active: "#7C3AED",
    hover: "rgba(124, 58, 237, 0.06)",
    selected: "rgba(124, 58, 237, 0.12)",
    disabled: "#B8B4C6",
    disabledBackground: "#ECE9F3",
  },
  headingGradient: { start: "#8800FF", middle: "#7461B3", end: "#8800FF" },
  sectionTint: "rgba(136, 0, 255, 0.05)",
  headerBorder: "rgba(76, 29, 149, 0.12)",
  heroGlow:
    "radial-gradient(ellipse 55% 45% at 35% 45%, rgba(124, 58, 237, 0.16), transparent 70%), radial-gradient(ellipse 45% 35% at 75% 30%, rgba(192, 38, 211, 0.08), transparent 70%)",
  tag: {
    bg: "rgba(124, 58, 237, 0.08)",
    border: "rgba(124, 58, 237, 0.25)",
    text: "#6D28D9",
  },
};

const lightShadows = {
  card: "0 6px 24px rgba(76, 29, 149, 0.08)",
  popover: "0 2px 8px rgba(76, 29, 149, 0.12)",
  icon: "none",
};

export const createAppTheme = (mode = "dark") => {
  const selectedPalette = mode === "light" ? lightPalette : darkPalette;
  const shadows = mode === "light" ? lightShadows : darkShadows;

  return createTheme({
    palette: selectedPalette,
    // Custom shadow tokens: theme.custom.shadows.card / .popover / .icon
    custom: { shadows },
    typography: {
      fontFamily: bodyFont,
      h1: { ...heading, fontWeight: 700 },
      h2: { ...heading, fontWeight: 700 },
      h3: { ...heading, fontWeight: 700 },
      h4: { ...heading, fontWeight: 600 },
      h5: { ...heading, fontWeight: 600 },
      h6: { ...heading, fontWeight: 600, letterSpacing: "-0.01em" },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarColor: `${selectedPalette.primary.main} ${selectedPalette.background.default}`,
            "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
              width: "8px",
              height: "8px",
            },
            "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
              borderRadius: "8px",
              backgroundColor: selectedPalette.primary.main,
            },
            "&::-webkit-scrollbar-track, & *::-webkit-scrollbar-track": {
              backgroundColor: selectedPalette.background.default,
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: selectedPalette.background.paper,
            border: `1px solid ${
              selectedPalette.divider || "rgba(255, 255, 255, 0.12)"
            }`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 500,
          },
          contained: {
            boxShadow: "none",
            "&:hover": {
              boxShadow: `0 0 20px ${selectedPalette.primary.main}40`,
            },
          },
          outlined: {
            borderColor: selectedPalette.primary.main,
            "&:hover": {
              borderColor: selectedPalette.primary.light,
              backgroundColor:
                selectedPalette.action?.hover || "rgba(139, 92, 246, 0.08)",
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderColor: selectedPalette.primary.main,
          },
        },
      },
    },
  });
};

// Default export for backward compatibility
export default createAppTheme("dark");
