import { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SIDEBAR_WIDTH = 220;

const DOT_COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#74b9ff", "#ff9ff3"];

export default function DashboardLayout({ title, menu, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const drawerContent = (
    <Box sx={{ pt: 2, px: 1.5 }}>
      <List disablePadding>
        {menu.map((item, i) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={i} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: "12px",
                  px: 2,
                  py: 1.5,
                  color: isActive ? "white" : "rgba(255,255,255,0.5)",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(92,107,192,0.6), rgba(92,107,192,0.2))"
                    : "transparent",
                  boxShadow: isActive
                    ? "inset 0 0 0 1px rgba(255,255,255,0.1)"
                    : "none",
                  position: "relative",
                  overflow: "hidden",
                  "&:hover": {
                    background: "rgba(255,255,255,0.07)",
                    color: "white",
                  },
                  "&::before": isActive
                    ? {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        top: "20%",
                        bottom: "20%",
                        width: "3px",
                        borderRadius: "0 3px 3px 0",
                        background: "#FFD93D",
                      }
                    : {},
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: DOT_COLORS[i % DOT_COLORS.length],
                    mr: 1.5,
                    flexShrink: 0,
                  }}
                />
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: 500, fontSize: 15 }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "#f0f2ff" }}>
      {/* TOPBAR */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 200,
          background: "#5C6BC0",
          boxShadow: "0 2px 20px rgba(92,107,192,0.4)",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            sx={{
              mr: 1.5,
              background: "rgba(255,255,255,0.15)",
              borderRadius: "10px",
              "&:hover": { background: "rgba(255,255,255,0.25)" },
            }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.5px",
              flexGrow: 1,
            }}
          >
            {title}
          </Typography>

          {user && (
            <Button
              onClick={handleLogout}
              sx={{
                background: "#FF6B6B",
                color: "white",
                borderRadius: "20px",
                px: 2.5,
                fontWeight: 700,
                fontSize: 13,
                boxShadow: "0 4px 12px rgba(255,107,107,0.4)",
                "&:hover": {
                  background: "#ff5252",
                  boxShadow: "0 6px 16px rgba(255,107,107,0.5)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              LOGOUT
            </Button>
          )}
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      <Drawer
        variant="persistent"
        open={sidebarOpen}
        sx={{
          width: sidebarOpen ? SIDEBAR_WIDTH : 0,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: SIDEBAR_WIDTH,
            background: "#1a1a2e",
            border: "none",
            top: "64px",
            height: "calc(100% - 64px)",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          mt: "64px",
          ml: sidebarOpen ? `${SIDEBAR_WIDTH}px` : 0,
          transition: "margin-left 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
