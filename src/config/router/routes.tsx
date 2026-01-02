/** @format */

import { lazy } from "react";

const Groups = lazy(() => import("../../page/teacher/groups"));
const Assignments = lazy(() => import("../../page/teacher/assignments"));
const Students = lazy(() => import("../../page/teacher/students"));
const StudentHome = lazy(() => import("../../page/student"));
export const LoginPage = lazy(() => import("../../page/auth/Login"));

export const ROUTES = {
  ["teacher"]: [
    {
      path: "/",
      element: <Groups />,
      role: "teacher",
    },
    {
      path: "/assignments",
      element: <Assignments />,
      role: "teacher",
    },
    {
      path: "/students",
      element: <Students />,
      role: "teacher",
    },
  ],
  ["student"]: [
    {
      path: "/",
      element: <StudentHome />,
      role: "student",
    },
  ],
};
