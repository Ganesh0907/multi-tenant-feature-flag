import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const ROLE_LABELS = {
  super_admin: "Super Admin",
  org_admin: "Org Admin",
  end_user: "End User",
};

export default function TopBar({ showLogout = true }) {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="topbar">
      <div className="topbar-left">
        <span className="brand">
          <span className="brand-mark" />
          Flagboard
        </span>
        {session?.role && (
          <span className={`role-badge ${session.role}`}>
            {ROLE_LABELS[session.role] || session.role}
          </span>
        )}
      </div>
      {showLogout && session && (
        <div className="topbar-right">
          <button className="btn-link" onClick={handleLogout}>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
