import "./App.css";
import { useState } from "react";
import { Box, AppBar, Toolbar, IconButton, useTheme, useMediaQuery } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HtmlNedir from "./pages/HtmlNedir";
import TemelYapi from "./pages/TemelYapi";
import Sidebar from "./components/Sidebar";
import WrongPage from "./pages/WrongPage";

const drawerWidth = 400;

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <div className="App">
      {isMobile && (
        <AppBar
          position="fixed"
          sx={{
            display: { xs: 'block', md: 'none' },
            backgroundColor: "#151619",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      )}

      <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} />
      
      <Box 
        sx={{ 
          ml: { xs: 0, md: `${drawerWidth}px` },
          mt: { xs: '64px', md: 0 },
          backgroundColor: "#faf9f9ff", 
          minHeight: "100vh",
          transition: theme.transitions.create(['margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/html/html-nedir" element={<HtmlNedir />} />
          <Route path="/html/temel-yapi" element={<TemelYapi />} />
          <Route path="*" element={<WrongPage />} />
        </Routes>
      </Box>
    </div>
  );
}

export default App;
