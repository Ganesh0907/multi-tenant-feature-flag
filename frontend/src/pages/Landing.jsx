import { Link } from "react-router-dom";
import TopBar from "../components/TopBar.jsx";

export default function Landing() {
  return (
    <div className="page">
      <TopBar showLogout={false} />
      <div className="center-screen">
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <p className="eyebrow" style={{ textAlign: "center" }}>
            Multi-tenant feature flag management
          </p>
          <h1 className="page-title" style={{ marginBottom: 24 }}>
            Choose how you're signing in
          </h1>
          <div className="chooser-grid">
            <Link to="/super-admin/login" className="chooser-card">
              <div className="chooser-swatch" style={{ background: "var(--amber)" }} />
              <p className="chooser-title">Super Admin</p>
              <p className="chooser-desc">
                Create organizations and view every tenant on the platform.
              </p>
            </Link>

            <Link to="/admin/login" className="chooser-card">
              <div className="chooser-swatch" style={{ background: "var(--indigo)" }} />
              <p className="chooser-title">Organization Admin</p>
              <p className="chooser-desc">
                Sign up or log in to create and manage feature flags for your org.
              </p>
            </Link>

            <Link to="/check" className="chooser-card">
              <div className="chooser-swatch" style={{ background: "var(--green)" }} />
              <p className="chooser-title">End User</p>
              <p className="chooser-desc">
                Check whether a feature is enabled for your organization. No login needed.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
