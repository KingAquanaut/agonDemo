import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

// This component is used to protect routes that require authentication. 
// It checks if the user is logged in and either renders the child routes or redirects to the login page.
export function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ padding: 24 }}>Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}