import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Wrap a page with this to require a specific role.
 * Usage: <ProtectedRoute role="org_admin" redirectTo="/admin/login"><AdminDashboard /></ProtectedRoute>
 */
export default function ProtectedRoute({ role, redirectTo, children }) {
  const { session } = useAuth();

  if (!session || session.role !== role) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
