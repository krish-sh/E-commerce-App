import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const ProtectedRoutes = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!user) {
    return <Navigate to={"/login"} replace state={{ from: location }} />;
  }

  if (user.role !== "user") {
    return <Navigate to={"/products"} replace />;
  }

  return <Outlet />;
};

const AdminProtectedRoute = ({ adminOnly = false }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!user) {
    return <Navigate to={"/login"} replace state={{ from: location }} />;
  }

  if (adminOnly && user.role !== "admin") {
    return <Navigate to={"/products"} replace />;
  }

  return <Outlet />;
};

export { AdminProtectedRoute, ProtectedRoutes };
