const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

/**
 * Low-level request helper. Attaches the bearer token (if present) and
 * normalizes error handling so every screen can just `await` and `catch`.
 */
async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    throw new Error(
      "Can't reach the server. Is the backend running on " + BASE_URL + "?"
    );
  }

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const message = data?.message || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export const api = {
  // ---- Auth ----
  superAdminLogin: (email, password) =>
    request("/auth/super-admin/login", {
      method: "POST",
      body: { email, password },
    }),

  signup: (email, password, organizationId) =>
    request("/auth/signup", {
      method: "POST",
      body: { email, password, organizationId },
    }),

  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: { email, password },
    }),

  // ---- Organizations ----
  createOrganization: (name, token) =>
    request("/organizations", {
      method: "POST",
      body: { name },
      token,
    }),

  getOrganizations: (token) =>
    request("/organizations", { token }),

  // ---- Feature flags (org admin, requires token) ----
  getFlags: (token) => request("/flags", { token }),

  createFlag: (key, enabled, token) =>
    request("/flags", {
      method: "POST",
      body: { key, enabled },
      token,
    }),

  updateFlag: (id, enabled, token) =>
    request(`/flags/${id}`, {
      method: "PUT",
      body: { enabled },
      token,
    }),

  deleteFlag: (id, token) =>
    request(`/flags/${id}`, {
      method: "DELETE",
      token,
    }),

  // ---- Public end-user check ----
  checkFlag: (key, organizationId) =>
    request("/flags/check", {
      method: "POST",
      body: { key, organizationId },
    }),
};
