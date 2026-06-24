import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TopBar from "../components/TopBar.jsx";
import { api } from "../api/client.js";

export default function UserCheck() {
  const [orgs, setOrgs] = useState([]);
  const [orgsLoading, setOrgsLoading] = useState(true);
  const [orgsError, setOrgsError] = useState("");

  const [organizationId, setOrganizationId] = useState("");
  const [key, setKey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null); // { key, enabled } | null

  useEffect(() => {
    api
      .getOrganizations()
      .then((data) => setOrgs(data))
      .catch((err) => setOrgsError(err.message))
      .finally(() => setOrgsLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!organizationId) {
      setError("Pick your organization first.");
      return;
    }
    if (!key.trim()) {
      setError("Enter a feature key to check.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await api.checkFlag(key.trim(), organizationId);
      setResult(data);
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
          <p className="eyebrow">End user</p>
          <h1 className="page-title">Check a feature flag</h1>
          <p className="page-subtitle">
            Pick your organization and enter the feature key you want to check.
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {orgsError && (
            <div className="alert alert-error">
              Couldn't load organizations: {orgsError}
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
              <label htmlFor="key">Feature key</label>
              <input
                id="key"
                type="text"
                placeholder="e.g. new_checkout_flow"
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? <span className="spinner" /> : null}
              {submitting ? "Checking…" : "Check feature"}
            </button>
          </form>

          {result && (
            <div className={`result-panel ${result.enabled ? "enabled" : "disabled"}`}>
              <p className="result-title">
                {result.enabled ? "Enabled" : "Disabled"}
              </p>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)" }}>
                <span className="key-pill">{result.key}</span> is{" "}
                {result.enabled ? "turned on" : "turned off"} for your organization.
              </p>
            </div>
          )}

          <div className="link-row">
            <Link to="/">← Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
