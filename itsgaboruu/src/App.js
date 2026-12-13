import React, { useEffect, useMemo } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Box, ThemeProvider, CssBaseline } from "@mui/material";
import { createAppTheme } from "./theme";
import { ThemeContextProvider, useThemeMode } from "./context/ThemeContext";
import "./i18n";
import Header from "./components/Header";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";
import ParticleBackground from "./components/ParticleBackground";
import Footer from "./components/Footer";

// Start each new page at the top (client-side navigation keeps the old scroll position)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const { mode, palette } = useThemeMode();
  const theme = useMemo(() => createAppTheme(mode, palette), [mode, palette]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router basename={process.env.PUBLIC_URL}>
        <ScrollToTop />
        <Box
          sx={{
            minHeight: "100vh",
            m: 0,
            p: 0,
            backgroundColor: theme.palette.background.default,
            position: "relative",
          }}
        >
          <ParticleBackground />
          <Box sx={{ position: "relative", zIndex: 10 }}>
            <Header />
            <Box sx={{ m: 0, p: 0 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
              </Routes>
            </Box>
          </Box>
          <Box
            sx={{
              maxWidth: "1000px",
              margin: "0 auto",
              px: 2,
              mt: 8,
              mb: 2,
            }}
          >
            <Footer />
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <AppContent />
    </ThemeContextProvider>
  );
}

export default App;
