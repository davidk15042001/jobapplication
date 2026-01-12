import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx"
import Loader from "../components/Loader.jsx";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  console.log("user", user);
  if (loading) return <Loader />;
  if (!user) return <Navigate to="/auth/login" replace />;
  if (user.role !== "ADMIN") return <Navigate to="/" replace />;

  return children;
}
