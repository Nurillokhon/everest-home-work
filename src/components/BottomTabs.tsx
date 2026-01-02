/** @format */

import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import { useState } from "react";
import { SIDEBAR_ROUTES } from "../constants/SidebarRouter";
import { useUserStore } from "../store/userStore";
import { useNavigate } from "react-router-dom";

export default function BottomTabs() {
  const [value, setValue] = useState(0);
  const { user } = useUserStore();
  const menu = SIDEBAR_ROUTES[user?.user?.role as "teacher" | "student"];
  const navigate = useNavigate();

  return (
    <Paper
      elevation={0}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        bgcolor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
        zIndex: 1200,
      }}
    >
      <BottomNavigation
        value={value}
        onChange={(_, v) => setValue(v)}
        showLabels
        sx={{
          bgcolor: "transparent",
          height: 64,
        }}
      >
        {menu?.map((item, index) => {
          return (
            <BottomNavigationAction
              onClick={() => {
                navigate(item?.path);
              }}
              key={index}
              label={item.name}
              icon={item.icon && <item.icon />}
              sx={tabStyle}
            />
          );
        })}
      </BottomNavigation>
    </Paper>
  );
}

const tabStyle = {
  color: "white",
  "&.Mui-selected": {
    color: "primary.main",
  },
  "& .MuiBottomNavigationAction-label": {
    fontSize: 11,
    transition: "all 0.2s",
  },
};
