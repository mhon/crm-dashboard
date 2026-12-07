# CRM Dashboard deployment and security audit

Audit date: 2026-12-07  
Repository: `mhon/crm-dashboard`  
Production frontend: `https://crm-dashboard-omega-umber.vercel.app`  
Intended Supabase project ref: `kxhrglyfrstcdrxjbpmj`

## Executive summary

The latest Vercel deployment inspected during this audit was **READY** and was built from `main` commit `4c6ca988a11d4cee7bc7dc57b9401a974d548710`. A READY deployment confirms that Vercel completed the build/deployment; it does not prove that Google OAuth, the API service, or database authorization works.

The browser's Google OAuth authorization URL supplied for this audit used Supabase project ref `cgvepsfrbtuuusowgrpv`, while the project intended for this CRM is `kxhrglyfrstcdrxjbpmj`. This is a confirmed project mismatch. The actual Vercel environment variable values were not decrypted or changed.

## Findings and required remediation

### 1. Supabase project mismatch — blocks correct OAuth

The OAuth request is being sent to:

`https://cgvepsfrbtuuusowgrpv.supabase.co/auth/v1/authorize`

The intended project is:

`https://kxhrglyfrstcdrxjbpmj.supabase.co`

In Vercel, verify that `SUPABASE_URL` is set to the intended project's URL for both Production and Preview. The matching `SUPABASE_ANON_KEY` must come from that same Supabase project. The Vite config maps these server-side build variables into the frontend's `import.meta.env.VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; separate `VITE_SUPABASE_*` variables are not required by the current build.

The API server also reads `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Configure its environment with the same intended project and matching anon/publishable key.

**No environment variable was changed as part of this audit.**

### 2. Google OAuth callback and redirect allowlist — verify manually

For the intended Supabase project:

- Google Cloud Console authorized redirect URI:
  `https://kxhrglyfrstcdrxjbpmj.supabase.co/auth/v1/callback`
- Supabase Auth Site URL should be the production app origin:
  `https://crm-dashboard-omega-umber.vercel.app`
- Supabase Auth additional redirect URLs should allow the exact app callback:
  `https://crm-dashboard-omega-umber.vercel.app/login`

The application code correctly builds its OAuth `redirectTo` from the current origin plus `/login`. The Google Client ID and Client Secret must be configured in the intended Supabase project, not only in a different project. These dashboard settings were not read or changed by this audit.

### 3. Synthetic developer login was not restricted to development — fixed in this PR

The previous AuthContext restored `orbit_dev_session` from localStorage without checking the build environment. The API token getter also returned `dev-token` whenever that key existed. This meant a synthetic local-development session could be accepted by the production frontend if the key were present in that browser.

This PR gates synthetic sessions and the `dev-token` API header behind `import.meta.env.DEV`, and clears a stale synthetic session key in production. Real Supabase session handling remains unchanged.

### 4. Frontend and API are separate deployment units

The Vite build outputs the frontend to `artifacts/crm/dist/public`. The root build script also builds workspace packages, including the Express API, but a static Vercel frontend deployment does not itself provide a continuously running Express API server.

The frontend's `VITE_API_URL` must point to the deployed Express API base URL. The API should expose `/api/healthz`; the frontend should call API routes under `/api`. The actual `VITE_API_URL` value was not decrypted, and the API endpoint was not independently verified during this audit.

Recommended Vercel project settings to compare with the dashboard:

- Root Directory: repository root (`./`)
- Install Command: `pnpm install`
- Build Command: `pnpm run build`
- Output Directory: `artifacts/crm/dist/public`
- Node.js version: use a version supported by the repository's dependencies and keep it consistent with CI and the API runtime

Do not change these settings without checking the current project configuration and preview build first.

### 5. Database row-level security needs a tenant/owner decision before SaaS use

The checked-in `supabase-setup.sql` creates policies that allow every authenticated user to read and write every row in `customers`, `orders`, and `notes`. The bootstrap schema has no `user_id` or `tenant_id` ownership column. This may be acceptable only for a deliberately shared single-workspace database; it is not per-user or per-company isolation.

Before allowing multiple unrelated businesses or customers to use the same database, design an ownership model, decide how existing records are assigned, and add tested RLS policies. Do not apply a generic ownership migration to production until the existing records have an approved ownership/backfill plan. This audit did not query or modify production rows or policies.

Also, `supabase-setup.sql` is a bootstrap script containing sample rows and non-idempotent policy creation. Do not rerun it against an existing production database as a troubleshooting step.

### 6. Secrets

The frontend needs only the Supabase project URL and public anon/publishable key. Never put a Supabase service-role key or other privileged server secret in a `VITE_*` variable or browser bundle. The backend Supabase client inspected in this audit uses the anon key and forwards the signed-in user's bearer token so database RLS can apply.

Environment variable names and deployment targets were inspected without decrypting their values. No secret values are included in this document.

## Safe verification checklist after approved configuration changes

1. Confirm Production and Preview `SUPABASE_URL` and `SUPABASE_ANON_KEY` point to the same intended Supabase project.
2. Confirm the Google provider is enabled in that project and the Client ID/Secret match the Google OAuth credential.
3. Confirm the Google callback URI and Supabase Site URL / redirect allowlist exactly match the values above.
4. Confirm the API service uses the same Supabase project and that its `/api/healthz` endpoint returns `{ "status": "ok" }`.
5. Trigger a Vercel Preview deployment and verify the build output before considering any Production deployment.
6. Test Google sign-in, sign-out, page refresh, and protected routes with a real test account.
7. Verify that the CRM can read/write only the records the approved ownership model permits.

## Audit boundaries

This PR changes application code and documentation only. It does not change Vercel environment variables, Supabase settings, Google Cloud credentials, production data, database schema, or production deployment settings. A Vercel preview build and runtime authentication test remain to be completed after the PR is opened.


## 7. API routing and backend authentication follow-up — 2026-12-07

**Verified after PR #4:** The current Production deployment is READY from `main` commit `ffcd6810d36a4eb876eb3456d2929fb0d2e6a7d3`. The owner supplied a Network capture for `GET /api/orders` showing a Vercel cache HIT with an HTML document titled `CRM Dashboard`, not a JSON API payload. This confirms the root SPA catch-all handled API paths. The observed 304 is a cache revalidation response; it does not indicate a successful API request.

**Hosting inspection:** The connected Render workspace lists only `biblia-backend-dev`, `biblia-backend`, and `VisionTrace-Search`; no CRM API service was found in that workspace. The repository contains an Express API, but its existence in GitHub is not evidence of a running service. The Vercel `VITE_API_URL` variable was present by name, but its value was not exposed/decrypted. The browser request was same-origin `/api/orders`, so it was not reaching a separate API origin.

**Source security review:** The Express router previously mounted customers, orders, notes, dashboard, companies, leads, tasks, and search without global authentication. AI, analytics, and workflows had route-local auth. The synthetic API token bypass also accepted any authorization value containing `dev-token` outside production mode. The SQL bootstrap has broad shared authenticated-user policies and no owner/tenant columns; this is not tenant isolation. No live database schema, data, or RLS policy was queried or modified.

**Remediation in this PR:** Exclude `/api/*` from Vercel's SPA rewrite; require verified Supabase authentication for every application API route while leaving `/api/healthz` public; gate the exact synthetic dev token behind an explicit non-production opt-in; restrict CORS to configured exact origins; and fail clearly when an API request receives HTML instead of JSON. A root Render Blueprint template is provided for a separate free-plan API service, with auto-deploy disabled and secrets marked for manual entry. The Blueprint must be explicitly synced by the owner; this PR does not create a Render service.

**Outstanding before use:** Review current Render free-plan limits; sync the Blueprint only when ready; configure API Supabase public credentials and CORS origins through Render's secure UI; verify health and authenticated CRUD on a Preview; set Preview `VITE_API_URL` to that API origin; verify actual database RLS and decide the ownership/tenant model before multi-user SaaS use. Production Vercel variables, Supabase settings, database, aliases, and live deployments were not changed.
