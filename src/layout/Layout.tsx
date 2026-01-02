/** @format */

import { useMediaQuery, useTheme } from "@mui/material";
import Sidebar from "../components/Sidebar";
import BottomTabs from "../components/BottomTabs";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div className="flex min-h-screen bg-gray-50">
      {isDesktop && <Sidebar />}

      <main
        className={`flex-1 ${!isDesktop ? "pb-20" : ""}`}
        style={{
          backgroundColor: theme.palette.background.default,
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </main>

      {!isDesktop && <BottomTabs />}
    </div>
  );
};

export default Layout;
