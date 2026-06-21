# PropSpace — Property Listing App

A full-stack property listing platform built for the practical exam project.
Users can register, log in, browse a public feed of properties, search/filter
by city and price, and — once authenticated — create, manage, and delete
their own listings from a private dashboard.

**Stack:** Angular (standalone components + Signals) + Tailwind CSS · Node.js + Express ·
MongoDB (Mongoose) · JWT auth

## Repository structure

```
propspace/
  backend/    -> Express REST API (see backend/README.md)
  frontend/   -> Angular client (see frontend/README.md)
```

## Quick start

You need two terminals — the backend and frontend run as separate processes.

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env   # then set MONGO_URI and JWT_SECRET in .env
npm run dev
```

**2. Frontend** (in a second terminal)
```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`. The frontend dev server proxies `/api` requests to the
backend on port 5000 automatically (see `frontend/proxy.conf.json`).

## How the project meets the exam specification

**Authentication & accounts**
- Registration with salted/hashed passwords (bcrypt), unique email + username.
- JWT-based login; protected routes reject missing/expired/invalid tokens with `401`.
- Profile read/write (username, phone, avatar URL) and password change
  (requires the current password) under "My Account".

**Property CRUD**
- Public feed (`GET /api/properties`) viewable by guests, filterable by city and price range.
- Private "My Listings" feed (`GET /api/properties/mine`) scoped to the logged-in user.
- Create / Update / Delete, all ownership-checked server-side — a user cannot modify or
  delete another user's listing even by calling the API directly.

**Backend layering**
- `routes/` only wires paths to middleware/controllers.
- `controllers/` hold all business logic, validation, and transformations.
- `models/` are the only layer that talks to MongoDB directly.

**Frontend practices**
- Modular, reusable standalone components (`PropertyCard`, `FilterSidebar`, `InputField`, etc.)
  — no single monolithic page component.
- Explicit Loading / Empty / Error states on every data-driven screen.
- Client-side form validation before any network call.
- Mount-once data fetching via `ngOnInit`, with `AuthService.bootstrap()` running exactly
  once on app start.
- A global functional HTTP interceptor (`authInterceptor`) attaches the JWT to every request
  automatically.
- Route guards (`authGuard`) redirect unauthenticated users away from dashboard screens and
  back to `/login`, and correctly wait for the session bootstrap to finish before deciding —
  so a hard refresh on a protected page doesn't briefly bounce a logged-in user.
- Global state managed with Angular Signals (`AuthService.user`, `.loading`,
  `.isAuthenticated`) rather than NgRx or RxJS subjects — simpler to read and sufficient for
  this app's scope.

**API design**
- RESTful resource routes using standard verbs (`GET`, `POST`, `PUT`, `DELETE`).
- Precise status codes: `200`/`201` success, `400` bad payloads, `401` auth failures,
  `403` ownership violations, `404` missing resources.
- Property schema references the owning `User` by ObjectId rather than embedding,
  since listings are queried independently and per-user lookups are frequent.

## Submission checklist

- [ ] Push this entire repository (backend + frontend, source + docs) to a **public** GitHub repo.
- [ ] Confirm `.env` is **not** committed (only `.env.example`) — see `.gitignore`.
- [ ] Verify the repo link opens and renders correctly before submitting it via the project form.
- [ ] Keep the repository public until grading is complete.
