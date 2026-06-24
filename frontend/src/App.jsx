import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import UserCheck from "./pages/UserCheck.jsx";
import SuperAdminLogin from "./pages/SuperAdminLogin.jsx";
import SuperAdminDashboard from "./pages/SuperAdminDashboard.jsx";
import AdminSignup from "./pages/AdminSignup.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* End user — public, no auth */}
      <Route path="/check" element={<UserCheck />} />

      {/* Super admin */}
      <Route path="/super-admin/login" element={<SuperAdminLogin />} />
      <Route
        path="/super-admin"
        element={
          <ProtectedRoute role="super_admin" redirectTo="/super-admin/login">
            <SuperAdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Org admin */}
      <Route path="/admin/signup" element={<AdminSignup />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="org_admin" redirectTo="/admin/login">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
