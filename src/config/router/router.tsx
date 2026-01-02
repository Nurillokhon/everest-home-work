/** @format */

import { createBrowserRouter, Navigate } from "react-router-dom";
import { Suspense } from "react";
import Layout from "../../layout/Layout";
import ProtectedRoute from "./index";
import { ROUTES, LoginPage } from "./routes";
import { useUserStore } from "../../store/userStore";
import Loader from "../../components/Loader";

export function generateRouter() {
  const { user } = useUserStore.getState();
  const routers = user ? ROUTES[user.user!.role as "teacher" | "student"] : [];

  return createBrowserRouter([
    {
      path: "/login",
      element: (
        <Suspense fallback={<Loader />}>
          <LoginPage />
        </Suspense>
      ),
    },
    {
      path: "/no-access",
      element: <h1>No Access</h1>,
    },
    {
      path: "/",
      element: (
        <Suspense fallback={<Loader />}>
          <Layout />
        </Suspense>
      ),
      children: [
        ...(routers.length > 0
          ? routers.map((route) => ({
              path: route.path,
              element: (
                <ProtectedRoute roles={[route.role]}>
                  {route.element}
                </ProtectedRoute>
              ),
            }))
          : [
              {
                path: "",
                element: <Navigate to="/login" replace />,
              },
            ]),

        {
          path: "*",
          element: <h1>404</h1>,
        },
      ],
    },
  ]);
}
