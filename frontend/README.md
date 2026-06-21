# PropSpace — Frontend (Angular)

Angular (standalone components + Signals) + Tailwind CSS frontend for the
PropSpace property listing platform.

## Architecture

```
src/app/
  core/
    models/        -> TypeScript interfaces for User, Property, payloads
    services/       -> AuthService (Signals-based global state), PropertyService, error helper
    guards/         -> authGuard — functional route guard for protected pages
    interceptors/   -> authInterceptor — attaches JWT to every outbound request
  shared/components/-> Reusable, modular UI blocks (PropertyCard, FilterSidebar, InputField, etc.)
  pages/            -> Route-level standalone components, lazy-loaded
```

## Setup

```bash
cd frontend
npm install
npm start          # or: npx ng serve
```

Runs on `http://localhost:4200` by default. `npm start` automatically proxies any `/api/...`
request to `http://localhost:5000` (see `proxy.conf.json`, wired into `angular.json`), so make
sure the backend is running first.

## Key implementation notes

- **Standalone components, no NgModules**: every component, including the root `App`, declares
  its own `imports` array. There is no `AppModule` anywhere in this project — this is the
  current default Angular architecture (v17+).
- **Signals for global state**: `AuthService` exposes `user`, `loading`, and a computed
  `isAuthenticated` signal instead of using RxJS subjects or React-style context. Any component
  can inject `AuthService` directly and read `auth.user()` reactively in its template — no
  provider wrapper needed, Angular's dependency injection handles that.
- **Session bootstrap on app start**: the root `App` component's `ngOnInit` calls
  `AuthService.bootstrap()` exactly once, mirroring the React version's mount-once session
  check. The `loading` signal stays `true` until that check resolves.
- **Auth guard waits for bootstrap**: `authGuard` is a functional guard that subscribes to
  `auth.loading` and only makes its allow/deny decision once the initial session check has
  finished. Without this, a hard refresh on a protected route could briefly believe the user
  is logged out and bounce them to `/login` before the token had a chance to be verified.
- **Global interceptor**: `authInterceptor` (functional HTTP interceptor) attaches the JWT to
  every outbound request automatically and clears it on a `401` response.
- **Route guards**: `authGuard` protects `/dashboard`, `/properties/new`, `/properties/:id/edit`,
  and `/profile`, redirecting unauthenticated visitors to `/login` with a `redirectTo` query
  param so they land back where they started after logging in.
- **Route order matters**: in `app.routes.ts`, static paths like `properties/new` are declared
  before the parameterized `properties/:id`, since Angular's router matches in array order —
  the reverse order would make `/properties/new` get incorrectly captured as `id: "new"`.
- **Async UX states**: every data-fetching page (`Home`, `Dashboard`, `PropertyDetail`,
  `PropertyEdit`) explicitly renders a Loading, Empty, or Error state.
- **Client-side validation**: `PropertyForm` and the auth pages validate required fields,
  numeric ranges, and formats before any network request is sent.
- **Ownership enforcement (defense in depth)**: the backend is the source of truth for
  ownership, but `PropertyEdit` also checks locally (`isOwner` getter) and shows a clear
  message rather than rendering an edit form for a listing the user doesn't own.
- **Lazy loading**: every page is lazy-loaded via `loadComponent` in the route config, so the
  initial bundle only includes the root shell, navbar, and routing — confirmed in the build
  output, which produces a separate chunk per page.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/frontend/browser/`. Serve this directory with any static file
server, and make sure the server falls back unknown paths to `index.html` so Angular's
client-side router can take over (most static hosts call this "SPA mode" or "history mode").
