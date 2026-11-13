import { useAuth } from "../Context/AuthContext";
import { Navigate, Outlet, replace } from "react-router-dom";

const PublicRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (user) return <Navigate to={"/products"} replace />;

  return <Outlet />;
};

export default PublicRoute;
