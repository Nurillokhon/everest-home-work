/** @format */

import { Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "../../store/userStore";

interface ProtectedRouteProps {
  children: React.ReactElement;
  roles: string[];
}

const ProtectedRoute = ({ children, roles }: ProtectedRouteProps) => {
  const { user } = useUserStore();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!roles.includes(user?.user?.role || "")) {
    return <Navigate to="/no-access" replace />;
  }

  return children;
};

export default ProtectedRoute;
