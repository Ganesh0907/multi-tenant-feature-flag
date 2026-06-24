# Flagboard — Multi-Tenant Feature Flag Frontend

A single React app (Vite + React Router) covering all three roles from the
assignment: Super Admin, Organization Admin, and End User.

## 1. Fix the backend first (one-time)

Two files in your backend `require('../models/User')` (capital U), but the
actual file is `models/user.js` (lowercase). This works on Windows but
**crashes on Mac/Linux** with `Cannot find module '../models/User'`.

Fix it in two files:

- `controllers/authController.js`
- `middleware/authMiddleware.js`

Change:
```js
const User = require('../models/User');
```
to:
```js
const User = require('../models/user');
```

## 2. Run the backend

```bash
cd backend
npm install
npm run dev        # nodemon server.js, defaults to port 5000
```

Make sure MongoDB is running locally (or update `MONGO_URI` in `.env` to
point at your own instance, e.g. MongoDB Atlas).

## 3. Run this frontend

```bash
cd frontend
npm install
npm run dev         # starts on http://localhost:5173
```

The frontend reads the backend URL from `.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```
Change this if your backend runs elsewhere.

## 4. Try the full flow

1. Go to `http://localhost:5173` — pick a portal from the landing page.
2. **Super Admin** (`/super-admin/login`) — log in with the credentials from
   the backend's `.env` (`SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD`).
   Create an organization, e.g. "Acme Corp".
3. **Org Admin** (`/admin/signup`) — pick "Acme Corp" from the dropdown,
   sign up, then create a feature flag like `new_checkout_flow` and toggle
   it on.
4. **End User** (`/check`) — pick "Acme Corp", type `new_checkout_flow`,
   submit, and see "Enabled".

## How the app is organized

```
src/
  api/client.js          one place that knows every backend endpoint
  context/AuthContext.jsx  who's logged in, stored in localStorage
  components/
    TopBar.jsx             role badge + logout, shown on every page
    ProtectedRoute.jsx      redirects to the right login if not authed
  pages/
    Landing.jsx             portal chooser
    UserCheck.jsx           end user — public, no login
    SuperAdminLogin.jsx
    SuperAdminDashboard.jsx create + list organizations
    AdminSignup.jsx         org admin signup (picks org from dropdown)
    AdminLogin.jsx
    AdminDashboard.jsx      create / toggle / delete feature flags
  App.jsx                  all routes
  index.css                shared design tokens & styles
```

## Notes / known backend constraints this frontend works around

- `POST /api/organizations` has no auth middleware on the backend — it's
  technically callable by anyone, not just the Super Admin. The frontend
  only exposes the "create org" button inside the Super Admin dashboard,
  but this isn't enforced server-side. Worth mentioning if asked about
  trade-offs.
- There's no endpoint to look up an organization by name, so Org Admin
  signup and the End User check both fetch the full public org list
  (`GET /api/organizations`) and let the person pick from a dropdown
  rather than typing a raw Mongo ID.
- `POST /api/auth/signup` returns `{ token, role }` only (no `organization`
  field), so the frontend attaches the chosen `organizationId` to the
  session manually right after signup.
- `POST /api/flags/check` returns 404 if the key doesn't exist for that org.
  The frontend shows that as an error message, distinct from "disabled",
  since a typo'd key and an intentionally-off flag are different problems.
