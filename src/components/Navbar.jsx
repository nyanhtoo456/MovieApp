import {
  AppBar,
  Box,
  Typography,
  Toolbar,
  Link,
  Button,
  Switch,
  FormControlLabel,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";

import{
 LightMode as LightModeIcon,
 DarkMode as DarkModeIcon,
 Menu as MenuIcon,
} from "@mui/icons-material"
import { useState } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";

export default function Navbar({ theme, toggleTheme }) {
  const navItems = [
    { key: "home", label: "home", to: "/" },
    { key: "movies", label: "movies", to: "/movies" },
    { key: "series", label: "series", to: "/series" },
    { key: "genres", label: "genres", to: "/genres" },
  ];

  const location = useLocation();
  const pathname = location.pathname || "/";

  const isActive = (to) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(to + "/");
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ bgcolor: "var(--appbar-bg)" }}>
        <Toolbar>
          <Link component={RouterLink} to="/" sx={{ textDecoration: "none" }}>
            <Typography
              variant="h5"
              fontWeight={800}
              sx={{ cursor: "pointer", color: "#a60606" }}
            >
              Movie App
            </Typography>
          </Link>

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Desktop nav buttons */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.key}
                  component={RouterLink}
                  to={item.to}
                  color="inherit"
                  aria-current={isActive(item.to) ? "page" : undefined}
                  sx={{
                    textTransform: "capitalize",
                    color: isActive(item.to) ? "#d30808" : "inherit",
                    fontWeight: isActive(item.to) ? 700 : 500,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Theme toggle for desktop */}
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={theme === "dark"}
                    onChange={toggleTheme}
                    color="default"
                    inputProps={{ "aria-label": "toggle theme" }}
                  />
                }
                label={theme === "dark" ? <DarkModeIcon sx={{ position: "absolute", top: "19px", color: "#c1bbbb" }} /> : <LightModeIcon sx={{ position: "absolute", top: "19px", color: "#c1bbbb" }} />}
                sx={{ ml: 1, color: "var(--text-color)" }}
              />
            </Box>

            {/* Mobile menu button (right aligned) */}
             <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={theme === "dark"}
                    onChange={toggleTheme}
                    color="default"
                    inputProps={{ "aria-label": "toggle theme" }}
                  />
                }
                label={theme === "dark" ? <DarkModeIcon sx={{ position: "absolute", top: "17px", color: "#e2dcdc" }} /> : <LightModeIcon sx={{ position: "absolute", top: "17px", color: "#c1bbbb" }} />}
                sx={{ ml: 1, color: "var(--text-color)" }}
              />
            </Box>
            <IconButton
              size="large"
              edge="end"
              color="inherit"
              aria-label="menu"
              aria-controls={menuOpen ? 'nav-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={menuOpen ? 'true' : undefined}
              onClick={handleMenuOpen}
              sx={{ display: { xs: 'flex', md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              id="nav-menu"
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              {navItems.map((item) => (
                <MenuItem
                  key={item.key}
                  component={RouterLink}
                  to={item.to}
                  onClick={handleMenuClose}
                >
                  {item.label}
                </MenuItem>
              ))}
             
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}