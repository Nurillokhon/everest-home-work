/** @format */

import HomeIcon from "@mui/icons-material/Home";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import AssignmentIcon from "@mui/icons-material/Assignment";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
/** @format */

export const SIDEBAR_ROUTES = {
  teacher: [
    {
      path: "/",
      name: "Groups",
      icon: HomeIcon,
    },
    {
      path: "/students",
      name: "Students",
      icon: SupervisedUserCircleIcon,
    },
    {
      path: "/assignments",
      name: "Assignments",
      icon: AssignmentIcon,
    },
  ],
  student: [
    {
      path: "/",
      name: "Homework",
      icon: HomeWorkIcon,
    },
  ],
};
