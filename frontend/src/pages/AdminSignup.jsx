import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar.jsx";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminSignup() {
  const [orgs, setOrgs] = useState([]);
  const [orgsLoading, setOrgsLoading] = useState(true);
  const [orgsError, setOrgsError] = useState("");

  const [organizationId, setOrganizationId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .getOrganizations()
      .then(setOrgs)
      .catch((err) => setOrgsError(err.message))
      .finally(() => setOrgsLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!organizationId) {
      setError("Select the organization you belong to.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await api.signup(email.trim(), password, organizationId);
      login({ ...data, organization: organizationId });
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page">
      <TopBar showLogout={false} />
      <div className="center-screen">
        <div className="card card-lg">
          <p className="eyebrow">Organization admin</p>
          <h1 className="page-title">Create your account</h1>
          <p className="page-subtitle">
            Sign up against the organization your team belongs to.
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {orgsError && (
            <div className="alert alert-error">
              Couldn't load organizations: {orgsError}
            </div>
          )}
          {!orgsLoading && orgs.length === 0 && !orgsError && (
            <div className="alert alert-error">
              No organizations exist yet. Ask your Super Admin to create one first.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="org">Organization</label>
              <select
                id="org"
                value={organizationId}
                onChange={(e) => setOrganizationId(e.target.value)}
                disabled={orgsLoading}
              >
                <option value="">
                  {orgsLoading ? "Loading organizations…" : "Select your organization"}
                </option>
                {orgs.map((org) => (
                  <option key={org._id} value={org._id}>
                    {org.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="email">Work email</label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <input
                id="confirm"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? <span className="spinner" /> : null}
              {submitting ? "Creating account…" : "Sign up"}
            </button>
          </form>

          <div className="link-row">
            Already have an account? <Link to="/admin/login">Log in</Link>
          </div>
          <div className="link-row">
            <Link to="/">← Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
