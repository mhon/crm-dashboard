# RESUME_PROMPT.md — CRM Dashboard Continuity Checkpoint

> **This is the copy/paste entry point for every new AI Agent.** Read this file and `AGENTS.md` before doing anything else. Then independently inspect the latest GitHub state. This checkpoint is a guide, not a substitute for current evidence.

## Copy/paste prompt for a new AI Agent

```text
You are continuing work on https://github.com/mhon/crm-dashboard.

MANDATORY FIRST STEPS:
1. Read the repository's AGENTS.md and RESUME_PROMPT.md completely before making changes.
2. Inspect the live GitHub repository: default branch, latest commits, open PRs, recently merged/closed PRs, changed files, CI checks, and relevant deployment evidence.
3. Treat GitHub as the source of truth. Validate every checkpoint item against current repository evidence. Do not assume this prompt is current.
4. Do not repeat already merged work. Identify the latest verified state and the next smallest safe task.
5. Follow all safety and approval rules in AGENTS.md.

PROJECT GOAL:
Recover and deploy the complete CRM Dashboard without depending on Replit, because the owner can no longer access Replit projects on the Starter plan. The app has a React/Vite frontend and a separate Express API backed by Supabase. Investigate whether both can safely run on Vercel or whether a separate API host is required.

CURRENT REPORTED SYMPTOM:
Google sign-in was confirmed working on a Vercel Preview deployment after a Preview-only Supabase environment override. On the Production domain, dashboard API requests returned 404:
- /api/dashboard/summary
- /api/dashboard/recent-orders
- /api/dashboard/order-status-breakdown

The API routes exist in the repository. The likely issue is missing/incorrect VITE_API_URL or the absence of a deployed API service, but verify current environment configuration and deployment evidence before concluding. A 404 is not proof of missing database tables.

DO NOT:
- Merge any PR without the owner's explicit approval.
- Change Production Vercel configuration, environment variables, deployments, Supabase data/schema/RLS, Google OAuth settings, or live infrastructure without explicit approval.
- expose or request secrets in chat; never commit service-role keys.
- rerun supabase-setup.sql against an existing database.
- assume Replit is currently available or that a Replit deployment is live.
- assume the frontend deployment includes the Express API.

When work is completed, update RESUME_PROMPT.md in the same PR with exact PR/branch/commit details, checks, deployment evidence, unresolved items, and next steps. Update AGENTS.md if permanent rules change.
```

---

## 1. Repository identity

- Repository: https://github.com/mhon/crm-dashboard
- Owner: `mhon`
- Default branch: `main` (reconfirm on every session)
- Application: CRM Dashboard + landing page
- Stack: React, Vite, TypeScript, Express 5, Node.js, Supabase, PostgreSQL, pnpm workspaces.

## 2. Latest verified GitHub checkpoint at document creation

**Checkpoint date:** 2026-12-07

- Latest observed default-branch commit: `5de309d715df215e309f59616153d5ab1f78adde`
- Commit message: merge PR #1, `fix(auth): restrict synthetic dev sessions and document deployment config`.
- PR #1: https://github.com/mhon/crm-dashboard/pull/1
- PR #1 status: merged on 2026-12-07 (GitHub search result confirmed).
- PR #1 branch: `fix/crm-auth-and-deployment-audit-2026-12-07`.
- PR #1 changed auth handling and deployment/security documentation. The PR body recorded that synthetic frontend sessions and API dev-token getter were restricted to development builds.
- PR #1 did not change Vercel environment variables, Supabase settings/data/schema, Google credentials, or Production deployment settings.
- The prior draft PR was closed by merging. Confirm subsequent commits/PRs before continuing.
- No other open PR was returned by the repository PR search at checkpoint time; recheck current state.

## 3. Application architecture

### Frontend
- Path: `artifacts/crm`
- React + Vite + TypeScript.
- Vite production output: `artifacts/crm/dist/public`.
- Vercel project previously identified by owner: `crm-dashboard`, team `raymond-bastasas-projects`.
- Production URL previously observed: https://crm-dashboard-omega-umber.vercel.app/login
- Vercel build settings documented in README/audit; verify current project settings rather than assuming they remain unchanged.

### API
- Path: `artifacts/api-server`
- Express 5 / Node.js.
- API source entry: `artifacts/api-server/src/index.ts`.
- App: `artifacts/api-server/src/app.ts`.
- Route registration: `artifacts/api-server/src/routes/index.ts`.
- Dashboard routes: `artifacts/api-server/src/routes/dashboard.ts`.
- Source listens on `API_PORT`, then `PORT`, default `3001`. Replit artifact config sets production port `8080`.
- API mounts router under `/api`.
- Replit artifact config documents health path `/api/healthz` and local service port `8080`. This is repository configuration evidence only, not proof of a live deployment.

### Supabase
- Intended project ref supplied by owner: `kxhrglyfrstcdrxjbpmj`.
- Intended URL: `https://kxhrglyfrstcdrxjbpmj.supabase.co`.
- Google OAuth callback supplied by owner: `https://kxhrglyfrstcdrxjbpmj.supabase.co/auth/v1/callback`.
- Use only public anon/publishable key in frontend. API currently uses caller's bearer token with anon key so RLS can apply.
- Never record actual keys or secrets in this document.
- The checked-in `supabase-setup.sql` includes sample data and broad authenticated-user policies. It is not a tenant-isolation model and must not be rerun on an existing/production database.

## 4. Deployment and authentication evidence

### Owner-reported / previously observed
- Owner confirmed Google sign-in worked on a Vercel Preview deployment after adding Preview-only branch-scoped `SUPABASE_URL` and `SUPABASE_ANON_KEY` values for the intended Supabase project.
- Preview URL previously created: https://crm-dashboard-nc47xkhu4-raymond-bastasas-projects.vercel.app
- The Production domain observed in console errors was `crm-dashboard-omega-umber.vercel.app`.
- Owner reported Production dashboard calls to the three dashboard endpoints returned HTTP 404.
- Owner reported they can no longer access Replit projects because the Starter plan now requires an upgrade to access existing projects.
- Connected Render account inspection previously showed BIBLIA-related services and VisionTrace-Search, but no CRM API service in the visible connected account. This does not rule out another account/provider.
- GitHub history includes Replit deployment commits, which show past Replit publishing activity. They do not prove the old deployment is still live.

### Important diagnosis
The frontend's API client reads `VITE_API_URL`. If this is unset or incorrect at build time, API calls may be sent to the frontend's own Vercel origin and return 404. First establish where the API currently runs (if anywhere), then decide the correct API base URL and deployment architecture. Do not infer database failure from route-level 404s.

### Prior security concern to re-audit
Earlier source inspection raised concern about development-token bypass logic in `artifacts/api-server/src/middlewares/rbac.ts` and uncertainty about whether auth middleware is mounted globally or route-by-route. PR #1 hardened the frontend synthetic session and API token getter, but a new agent must independently inspect the merged source and actual middleware mounting before exposing routes publicly. Also review RLS and shared-workspace policy implications.

## 5. Current workstream and next steps

**Primary workstream: restore full-stack deployment independent of Replit.**

1. Re-read current README and `docs/DEPLOYMENT_AUDIT.md`.
2. Inspect the latest merged source for API route mounting, auth middleware, CORS, Supabase client construction, and all development bypasses.
3. Inspect Vercel project settings and environment-variable scopes without printing secret values. Determine the current Production and Preview `VITE_API_URL` presence/scope/value target safely.
4. Inspect Vercel build/runtime constraints and determine whether the Express API can be migrated to Vercel functions safely. Consider route compatibility, request/response behavior, cold starts, limits, CORS, and health checks.
5. If a separate API host is required, compare viable options and their free-tier limits before asking the owner to approve any new service. Do not create infrastructure without approval.
6. Implement the smallest safe Preview-only change in a focused branch/PR.
7. Verify Preview API health and all three dashboard endpoints with an authenticated session; verify data access and RLS behavior.
8. Verify other CRM routes and build/test checks as scope permits.
9. Update this file in the same PR with exact evidence and next actions.
10. Ask the owner before merge or any Production change.

## 6. Known files to inspect first

- `AGENTS.md`
- `RESUME_PROMPT.md`
- `README.md`
- `docs/DEPLOYMENT_AUDIT.md`
- `artifacts/crm/vite.config.ts`
- `artifacts/crm/src/App.tsx`
- `artifacts/crm/src/contexts/AuthContext.tsx`
- `artifacts/api-server/src/index.ts`
- `artifacts/api-server/src/app.ts`
- `artifacts/api-server/src/routes/index.ts`
- `artifacts/api-server/src/routes/dashboard.ts`
- `artifacts/api-server/src/lib/supabase.ts`
- `artifacts/api-server/src/middlewares/rbac.ts`
- `artifacts/api-server/.replit-artifact/artifact.toml`
- `artifacts/crm/.replit-artifact/artifact.toml`
- `supabase-setup.sql` (read-only review unless a migration is explicitly approved)

## 7. PR and verification log

| Date | PR / commit | Status | Notes |
|---|---|---|---|
| 2026-12-07 | PR #1 — [fix(auth): restrict synthetic dev sessions and document deployment config](https://github.com/mhon/crm-dashboard/pull/1) | Merged | Hardened development-only synthetic auth behavior and added deployment/security documentation. Production settings and database were not changed. |

Append new entries; do not delete historical entries. Keep this log factual and link every PR.

## 9. Current authentication recovery work — 2026-12-07

**Owner-reported symptom:** After clicking Continue with Google on the Production login page, Supabase returns to `/login` with an implicit-flow hash containing `access_token` and `refresh_token`, but the application does not reliably complete navigation to `/dashboard`. The supplied callback JWT issuer identifies the intended Supabase project `kxhrglyfrstcdrxjbpmj`; do not repeat the earlier project-mismatch diagnosis for this callback.

**Security incident:** The owner pasted a callback URL containing live-looking Supabase access/refresh credentials and a Google provider token into chat. Treat them as exposed. Never copy these values into GitHub, logs, screenshots, tests, or this checkpoint. Owner should revoke the affected Supabase session(s) and Google connected-app access as appropriate.

**Current proposed fix:**
- Branch: `fix/google-oauth-callback-session-redirect-2026-12-07`
- Scope: explicitly capture only Supabase `access_token` and `refresh_token` from the OAuth URL fragment, immediately remove callback credentials from browser address/history, await `getSession()`, and call `supabase.auth.setSession()` if the SDK did not already restore a session.
- Preserve development-only synthetic login behavior.
- Surface callback errors on the login screen without logging tokens.
- Production configuration, Supabase provider settings, and live deployments must remain unchanged.
- PR: [#3 — fix(auth): recover Google OAuth callback sessions and redirect](https://github.com/mhon/crm-dashboard/pull/3) (Draft; not merged). Initial implementation commit: `1874d8f063c5fc93759aae8920e7320161ed37ca`; the branch also contains the subsequent checkpoint update. Validation: Vercel Preview deployment `dpl_GhjTVWz3T8eDjtkNouqMaMnCy3cE` is READY for implementation commit `1874d8f` at `https://crm-dashboard-40w65kd85-raymond-bastasas-projects.vercel.app`. Its build log confirms `pnpm run build`, workspace typechecks (including `artifacts/crm`), and Vite production builds completed. Existing Rollup sourcemap/chunk-size warnings were non-fatal. GitHub Actions has no workflow runs. Owner-driven Google OAuth end-to-end verification is still pending; do not consider authentication fully verified until the owner confirms successful dashboard redirect and that the callback fragment disappears.

**Known source behavior before this fix:** `LoginRoute` redirects to `/dashboard` only after the AuthContext session state becomes non-null. The previous AuthContext relied solely on automatic Supabase URL detection plus `getSession()` / `onAuthStateChange()`; there was no explicit fallback for a callback hash that remained on `/login`.

## 8. Handoff completion checklist

Before ending any work session, ensure:

- [ ] Current branch and base branch are stated.
- [ ] PR link/number and state are recorded (or clearly say no PR created).
- [ ] Commit SHA(s) are recorded.
- [ ] Changed files and purpose are listed.
- [ ] Typecheck, tests, build, and CI outcomes are recorded separately.
- [ ] Preview/Production deployment evidence is recorded separately.
- [ ] Owner-reported observations are distinguished from independently verified facts.
- [ ] Outstanding risks, blocked items, and next exact action are documented.
- [ ] `RESUME_PROMPT.md` is updated in the PR.
- [ ] `AGENTS.md` is updated if permanent rules changed.
- [ ] No unauthorized Production changes or merges occurred.
