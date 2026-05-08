# Excellence24x7

A production-grade marketing and support website for Excellence24x7, a freelance IT solutions brand based in Portsmouth, VA.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/excellence24x7 run dev` — run the frontend Vite dev server
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — express-session secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (artifact: excellence24x7, preview at `/`)
- API: Express 5 (artifact: api-server, routes at `/api`)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Auth: express-session with bcryptjs, httpOnly cookies, 7-day expiry
- Build: esbuild (CJS bundle)

## Where things live

- `lib/db/src/schema/` — All DB table definitions (users, tickets, software_tools, contacts, download_requests)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contracts)
- `lib/api-client-react/src/generated/api.ts` — Generated React Query hooks
- `lib/api-zod/src/generated/api.ts` — Generated Zod schemas
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/excellence24x7/src/pages/` — All frontend page components
- `artifacts/excellence24x7/src/components/` — Shared components (Navbar, Footer, ui/)
- `artifacts/excellence24x7/src/context/auth.tsx` — Auth context (useAuth hook)
- `artifacts/excellence24x7/src/index.css` — Global theme (Inter font, deep blue primary, orange secondary)

## Architecture decisions

- Contract-first API: OpenAPI spec → Orval codegen → React Query hooks + Zod schemas. Never edit generated files.
- Session-cookie auth: httpOnly, sameSite:lax, secure in production. Role stored in session.
- Admin panel is hidden from public navigation — only accessible at `/admin`. Admin role checked server-side.
- Download flow: email capture modal → `useRequestDownload` → if `useExternalUrl: true`, open `externalUrl` in new tab.
- `api-zod/src/index.ts` must only have `export * from "./generated/api"` — Orval doesn't regenerate this file.

## Product

- **Landing page** (`/`): Hero, services grid, stats, platform support, featured downloads, testimonials, FAQ, partner CTA
- **About** (`/about`): Company story, mission, values, facts
- **Downloads** (`/downloads`): Filterable tool catalog with platform tabs, search, email-capture download modal
- **Support** (`/support`): Auth-gated ticket dashboard — create, list, and view support tickets with status tracking
- **Contact** (`/contact`): Contact form (stored in DB)
- **Partner** (`/partner`): Partner program info + inquiry form
- **Login/Register** (`/login`, `/register`): Session-cookie email/password auth
- **Admin** (`/admin`): Hidden admin panel — dashboard stats, ticket management (respond/update status), contacts, software tools
- **Legal pages**: Terms, Privacy Policy, License Agreement, Refund Policy, Disclaimer

## User preferences

- Light mode only (no dark mode toggle exposed to users)
- Inter font throughout
- Deep blue primary (215 100% 35%), orange secondary (24 100% 55%)
- Microsoft/DigitalOcean design inspiration — clean, professional, enterprise feel
- Phone: (757) 393-8481 | Address: 140 City Park Ave, Portsmouth, VA 23701

## Gotchas

- Admin login uses a separate session from regular user login. Admin credentials: `admin@excellence24x7.com` / `Admin@Excellence2024!`
- The admin route (`POST /api/admin/login`) is separate from regular auth (`POST /api/auth/login`). Admin must use the regular login form — the API server checks the admin email/password against env vars.
- `useListAdminTickets` returns ALL tickets (no server-side filter) — filtering is done client-side.
- Do NOT run `pnpm dev` at workspace root — use `restart_workflow` instead.
- After codegen, `lib/api-zod/src/index.ts` must remain as single-line `export * from "./generated/api"`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- API base URL is `/api` (handled by shared reverse proxy)
