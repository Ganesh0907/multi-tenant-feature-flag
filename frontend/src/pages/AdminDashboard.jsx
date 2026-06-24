import { useEffect, useState } from "react";
import TopBar from "../components/TopBar.jsx";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminDashboard() {
  const { session } = useAuth();
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [togglingId, setTogglingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [key, setKey] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");

  async function loadFlags() {
    setLoading(true);
    setListError("");
    try {
      const data = await api.getFlags(session.token);
      setFlags(data);
    } catch (err) {
      setListError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFlags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setFormError("");

    const trimmedKey = key.trim();
    if (!trimmedKey) {
      setFormError("Feature key is required.");
      return;
    }
    if (!/^[a-zA-Z0-9_\-.]+$/.test(trimmedKey)) {
      setFormError("Use letters, numbers, underscores, hyphens, or dots only.");
      return;
    }
    if (flags.some((f) => f.key === trimmedKey)) {
      setFormError(`"${trimmedKey}" already exists for your organization.`);
      return;
    }

    setCreating(true);
    try {
      await api.createFlag(trimmedKey, enabled, session.token);
      setKey("");
      setEnabled(false);
      await loadFlags();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleToggle(flag) {
    setTogglingId(flag._id);
    setListError("");
    try {
      const updated = await api.updateFlag(flag._id, !flag.enabled, session.token);
      setFlags((prev) => prev.map((f) => (f._id === updated._id ? updated : f)));
    } catch (err) {
      setListError(err.message);
    } finally {
      setTogglingId(null);
    }
  }

  async function handleDelete(flag) {
    if (!window.confirm(`Delete "${flag.key}"? This can't be undone.`)) return;
    setDeletingId(flag._id);
    setListError("");
    try {
      await api.deleteFlag(flag._id, session.token);
      setFlags((prev) => prev.filter((f) => f._id !== flag._id));
    } catch (err) {
      setListError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page">
      <TopBar />
      <div className="container">
        <p className="eyebrow">Organization admin</p>
        <h1 className="page-title">Feature flags</h1>
        <p className="page-subtitle">
          Create flags and toggle them on or off for your organization.
        </p>

        <div className="card" style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: "1rem", margin: "0 0 16px" }}>Create a feature flag</h2>

          {formError && <div className="alert alert-error">{formError}</div>}

          <form onSubmit={handleCreate}>
            <div className="field">
              <label htmlFor="key">Feature key</label>
              <input
                id="key"
                type="text"
                className="mono"
                placeholder="e.g. new_checkout_flow"
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
              <p className="helper-text">
                A short identifier your code or end users will check against.
              </p>
            </div>

            <div className="checkbox-row">
              <input
                id="enabled"
                type="checkbox"
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
              />
              <label htmlFor="enabled">Enable immediately after creating</label>
            </div>

            <button type="submit" className="btn btn-amber" disabled={creating}>
              {creating ? "Creating…" : "Create flag"}
            </button>
          </form>
        </div>

        <div className="card">
          <div className="list-header">
            <h2 style={{ fontSize: "1rem", margin: 0 }}>Your organization's flags</h2>
            <span className="helper-text" style={{ margin: 0 }}>
              {flags.length} total
            </span>
          </div>

          {listError && <div className="alert alert-error">{listError}</div>}

          {loading ? (
            <div className="empty-state">
              <span className="spinner spinner-dark" />
            </div>
          ) : flags.length === 0 ? (
            <div className="empty-state">No flags yet. Create the first one above.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Key</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {flags.map((flag) => (
                  <tr key={flag._id}>
                    <td>
                      <span className="key-pill">{flag.key}</span>
                    </td>
                    <td>
                      <label className="toggle" title={flag.enabled ? "Disable" : "Enable"}>
                        <input
                          type="checkbox"
                          checked={flag.enabled}
                          disabled={togglingId === flag._id}
                          onChange={() => handleToggle(flag)}
                        />
                        <span className="toggle-slider" />
                      </label>{" "}
                      <span className={`status-dot ${flag.enabled ? "on" : "off"}`}>
                        {flag.enabled ? "On" : "Off"}
                      </span>
                    </td>
                    <td>{new Date(flag.createdAt).toLocaleDateString()}</td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn btn-danger btn-sm"
                        disabled={deletingId === flag._id}
                        onClick={() => handleDelete(flag)}
                      >
                        {deletingId === flag._id ? "Deleting…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
