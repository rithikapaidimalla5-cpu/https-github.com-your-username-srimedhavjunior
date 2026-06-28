# Sri Medha V — Full Integration (DBMS + CareerHub)

This project merges two earlier projects into one:

- **`sri_medha_v_dbms`** — the school website with the **inquiry form**, the
  **admin dashboard** (login, inquiries management, reset-password), and the
  **Supabase database** connection. Used as the base.
- **`srimedha-first`** — the animated **CareerHub** experience: a figurine
  carousel plus four cinematic career pages (Doctor / Engineer / CA / Lawyer).

The result keeps everything from the DBMS project untouched and replaces its
"Coming Soon" CareerHub stub with the full animated CareerHub.

## What you get

| URL                     | What it is                                    | Source    |
| ----------------------- | --------------------------------------------- | --------- |
| `/`                     | Home (with Book-a-Visit inquiry form)         | DBMS      |
| `/courses`, `/gallery`  | Standard site pages                           | DBMS      |
| `/admin`                | Admin dashboard                               | DBMS      |
| `/admin/login`          | Admin login                                   | DBMS      |
| `/admin/inquiries`      | Inquiry management (DB-backed)                | DBMS      |
| `/admin/reset-password` | Password reset                                | DBMS      |
| `/careerhub`            | Figurine carousel — tap a figurine to explore | CareerHub |
| `/careerhub/medscape`   | Doctor — NEET / EAMCET / BITSAT / CUET / etc. | CareerHub |
| `/careerhub/cinematic`  | Engineer — JEE / EAMCET / BITSAT / NDA / etc. | CareerHub |
| `/careerhub/sky`        | Chartered Accountant — scroll-driven journey  | CareerHub |
| `/careerhub/lawyer`     | Lawyer — CLAT / AILET / LAWCETs / CUET        | CareerHub |

Each CareerHub sub-page has a "← CareerHub" back link to the carousel.
The carousel has a "← Back to Sri Medha V" link to the main site home.

## Database / admin — unchanged

The inquiry form, admin dashboard, and Supabase wiring are exactly as they were
in the DBMS project:

- `src/lib/supabase.ts` — Supabase client + inquiry service + schemas
- `src/components/site/BookVisitModal.tsx` — inquiry form (writes to Supabase)
- `src/routes/admin/*` — dashboard, inquiries, login, reset-password
- `.env` — `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (carried over)
- `<Toaster />` in `__root.tsx` — toast notifications for the admin/forms

## What was added from the CareerHub project

- `src/routes/careerhub.tsx` — replaced the stub with the figurine carousel
- `src/routes/careerhub_.cinematic.tsx` — Engineer page
- `src/routes/careerhub_.lawyer.tsx` — Lawyer page
- `src/routes/careerhub_.medscape.tsx` — Doctor page
- `src/routes/careerhub_.sky.tsx` — CA page
- `src/assets/figurine/`, `src/assets/lawyer/`, `src/assets/sky/` — images & videos
- `public/hero-bg.webm` — cinematic background for the Engineer route
- CareerHub styles appended to `src/styles.css`:
  - `liquid-glass` utility (Engineer glass card)
  - gold/noir theme tokens (`--color-gold`, `--color-noir`, etc.)
  - `.glass-card`, `.exam-btn`, `.exam-shimmer`, `.dust`
  - `shimmer` and `dust-float` keyframes

## How the routing works

CareerHub sub-routes use TanStack Router's flat-file convention with the
trailing-underscore opt-out, so they share the `/careerhub` URL prefix but render
as standalone fullscreen pages (NOT nested inside `careerhub.tsx` via an
`<Outlet />`):

```
src/routes/careerhub.tsx            → /careerhub           (carousel)
src/routes/careerhub_.medscape.tsx  → /careerhub/medscape  (standalone)
src/routes/careerhub_.cinematic.tsx → /careerhub/cinematic (standalone)
src/routes/careerhub_.sky.tsx       → /careerhub/sky       (standalone)
src/routes/careerhub_.lawyer.tsx    → /careerhub/lawyer    (standalone)
```

`src/routeTree.gen.ts` is pre-written to register both the admin routes and the
new CareerHub routes; TanStack Router's plugin will also regenerate it
automatically on the first `npm run dev`.

## Running it

```bash
npm install
npm run dev
```

The `.env` already contains the Supabase keys, so the inquiry form and admin
dashboard will connect to the same database as before.
