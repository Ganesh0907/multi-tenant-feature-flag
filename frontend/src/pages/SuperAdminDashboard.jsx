import { useEffect, useState } from "react";
import TopBar from "../components/TopBar.jsx";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function SuperAdminDashboard() {
  const { session } = useAuth();
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");

  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  async function loadOrgs() {
    setLoading(true);
    setListError("");
    try {
      const data = await api.getOrganizations(session.token);
      setOrgs(data);
    } catch (err) {
      setListError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrgs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!name.trim()) {
      setFormError("Organization name is required.");
      return;
    }

    setCreating(true);
    try {
      const org = await api.createOrganization(name.trim(), session.token);
      setName("");
      setFormSuccess(`Created "${org.name}".`);
      await loadOrgs();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="page">
      <TopBar />
      <div className="container">
        <p className="eyebrow">Super admin</p>
        <h1 className="page-title">Organizations</h1>
        <p className="page-subtitle">
          Create new tenant organizations and see every organization on the platform.
        </p>

        <div className="card" style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: "1rem", margin: "0 0 16px" }}>Create an organization</h2>

          {formError && <div className="alert alert-error">{formError}</div>}
          {formSuccess && <div className="alert alert-success">{formSuccess}</div>}

          <form onSubmit={handleCreate} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div className="field" style={{ flex: 1, marginBottom: 0 }}>
              <input
                type="text"
                placeholder="e.g. Acme Corp"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-amber" disabled={creating}>
              {creating ? "Creating…" : "Create org"}
            </button>
          </form>
        </div>

        <div className="card">
          <div className="list-header">
            <h2 style={{ fontSize: "1rem", margin: 0 }}>All organizations</h2>
            <span className="helper-text" style={{ margin: 0 }}>
              {orgs.length} total
            </span>
          </div>

          {listError && <div className="alert alert-error">{listError}</div>}

          {loading ? (
            <div className="empty-state">
              <span className="spinner spinner-dark" />
            </div>
          ) : orgs.length === 0 ? (
            <div className="empty-state">No organizations yet. Create the first one above.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Organization ID</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {orgs.map((org) => (
                  <tr key={org._id}>
                    <td>{org.name}</td>
                    <td>
                      <span className="key-pill">{org._id}</span>
                    </td>
                    <td>{new Date(org.createdAt).toLocaleDateString()}</td>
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
