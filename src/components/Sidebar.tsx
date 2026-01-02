/** @format */

import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  useTheme,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { SIDEBAR_ROUTES } from "../constants/SidebarRouter";
import { useUserStore } from "../store/userStore";

export default function Sidebar() {
  const { user } = useUserStore();
  const menu = SIDEBAR_ROUTES[user?.user?.role as "teacher" | "student"];
  const navigate = useNavigate();

  const { pathname } = useLocation();
  const theme = useTheme();

  return (
    <Box
      sx={{
        width: 260,
        minHeight: "100vh",
        bgcolor: "background.paper",
        borderRight: `1px solid ${theme.palette.divider}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ px: 3, py: 2 }}>
        <Typography variant="h6" fontWeight={600}>
          HomeWork
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Manage your groups easily
        </Typography>
      </Box>

      <Divider />

      <List sx={{}}>
        {menu?.map((item) => {
          const active = pathname === item.path;

          return (
            <ListItemButton
              onClick={() => {
                navigate(item.path);
              }}
              key={item.path}
              selected={active}
              sx={{
                mb: 0.5,
                "&.Mui-selected": {
                  bgcolor: "action.selected",
                },
                "&.Mui-selected:hover": {
                  bgcolor: "action.selected",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: active ? "#ffffff" : "#ffffff",
                }}
              >
                {item.icon && <item.icon />}
              </ListItemIcon>

              <ListItemText
                primary={item?.name}
                primaryTypographyProps={{
                  fontWeight: active ? 600 : 500,
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {/* Footer */}
      <Box sx={{ mt: "auto", px: 3, py: 2 }}>
        <Typography variant="caption" color="text.disabled">
          © 2025 My App
        </Typography>
      </Box>
    </Box>
  );
}
