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
Google sign-in was confirmed working by the owner after PR #4 fixed SPA deep-link routing. On the Production domain, dashboard API requests returned HTML instead of JSON:
- /api/dashboard/summary
- /api/dashboard/recent-orders
- /api/dashboard/order-status-breakdown

The API routes exist in the repository. The owner-provided Network capture confirms `/api/orders` was served as cached SPA HTML by Vercel. No CRM API service was found in the connected Render workspace. `VITE_API_URL` exists in Vercel, but its value was not inspected. A routing failure is not proof of missing database tables.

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



## Current verified checkpoint — 2026-12-07 (supersedes earlier stale status below)

- Default branch: `main`; latest commit: `ce83dd18e99d2cd3adab658316b25af9caa18b06`, merge of PR #5.
- PR #5 is merged. It separates API routing from the Vercel SPA fallback, adds central API authentication and CORS controls, and adds the Render Blueprint in `render.yaml`.
- Render service `crm-dashboard-api-fovb` was created from the Blueprint in workspace VisionTrace. Service ID: `srv-dcbauik0916s73ebgn80`; URL: https://crm-dashboard-api-fovb.onrender.com; plan: Free; region: Oregon; branch: main; auto-deploy: off; health check: `/api/healthz`.
- First Render deploy `dep-dcbauj40916s73ebgo7g` failed during build. Verified build log: `EROFS: read-only file system, unlink '/usr/bin/pnpm'`, triggered by `corepack enable` in the Render build command. No application compilation or runtime step was reached.
- Current repair branch: `fix/render-pnpm-readonly-build-2026-12-07` (created from the current `main`). Intended change: remove only the unnecessary `corepack enable` command from `render.yaml`; retain frozen-lockfile installation and API build command. Draft PR #6: https://github.com/mhon/crm-dashboard/pull/6 (open, unmerged). Do not merge it without owner approval.
- Render service exists but is not yet healthy. Do not claim API health or data access. The failed build is a build-environment filesystem issue, not evidence of invalid Supabase credentials.
- Owner explicitly authorized: create the Free-tier Render API service and configure Vercel Preview only. Production Vercel settings, environment variables, aliases, and deployments must remain untouched.
- After the build fix is merged/otherwise applied with owner approval, retry Render deployment (auto-deploy remains off), set the two Render secrets through Render's secure Environment UI (`SUPABASE_URL`, `SUPABASE_ANON_KEY`), verify `/api/healthz`, then configure Vercel Preview `VITE_API_URL=https://crm-dashboard-api-fovb.onrender.com` and redeploy Preview only. Verify authenticated API routes before any Production discussion.
- PR #6 changes `render.yaml` and this checkpoint only; no Vercel environment variables or deployments were changed in this repair step. No Supabase settings, schema, policies, or data were changed. No PR has been merged by this agent.



## Current verified checkpoint — 2026-12-07 (supersedes earlier stale status below)

- Default branch: `main`; latest commit: `ce83dd18e99d2cd3adab658316b25af9caa18b06`, merge of PR #5.
- PR #5 is merged. It separates API routing from the Vercel SPA fallback, adds central API authentication and CORS controls, and adds the Render Blueprint in `render.yaml`.
- Render service `crm-dashboard-api-fovb` was created from the Blueprint in workspace VisionTrace. Service ID: `srv-dcbauik0916s73ebgn80`; URL: https://crm-dashboard-api-fovb.onrender.com; plan: Free; region: Oregon; branch: main; auto-deploy: off; health check: `/api/healthz`.
- First Render deploy `dep-dcbauj40916s73ebgo7g` failed during build. Verified build log: `EROFS: read-only file system, unlink '/usr/bin/pnpm'`, triggered by `corepack enable` in the Render build command. No application compilation or runtime step was reached.
- Current repair branch: `fix/render-pnpm-readonly-build-2026-12-07` (created from the current `main`). Intended change: remove only the unnecessary `corepack enable` command from `render.yaml`; retain frozen-lockfile installation and API build command. A focused PR is required; do not merge it without owner approval.
- Render service exists but is not yet healthy. Do not claim API health or data access. The failed build is a build-environment filesystem issue, not evidence of invalid Supabase credentials.
- Owner explicitly authorized: create the Free-tier Render API service and configure Vercel Preview only. Production Vercel settings, environment variables, aliases, and deployments must remain untouched.
- After the build fix is merged/applied with owner approval, retry Render deployment (auto-deploy remains off), set the two Render secrets through Render's secure Environment UI (`SUPABASE_URL`, `SUPABASE_ANON_KEY`), verify `/api/healthz`, then configure Vercel Preview `VITE_API_URL=https://crm-dashboard-api-fovb.onrender.com` and redeploy Preview only. Verify authenticated API routes before any Production discussion.
- No Vercel environment variables or deployments were changed in this repair step. No Supabase settings, schema, policies, or data were changed. No PR has been merged by this agent.

## 1. Repository identity

- Repository: https://github.com/mhon/crm-dashboard
- Owner: `mhon`
- Default branch: `main` (reconfirm on every session)
- Application: CRM Dashboard + landing page
- Stack: React, Vite, TypeScript, Express 5, Node.js, Supabase, PostgreSQL, pnpm workspaces.

## 2. Latest verified GitHub checkpoint at document creation

**Checkpoint date:** 2026-12-07

- Latest verified default-branch commit at this checkpoint update: `555fc602800223412de14c1636fd484e983a9464` (merge PR #3).
- Commit message: merge PR #3, `fix(auth): recover Google OAuth callback sessions and redirect`.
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
| 2026-12-07 | PR #3 — [fix(auth): recover Google OAuth callback sessions and redirect](https://github.com/mhon/crm-dashboard/pull/3) | Merged | Added explicit implicit-flow hash recovery and login error display. Production deployment `dpl_6jszLTYXYQ6bxP3raUYwpeWADDBo` is READY on merge commit `555fc602`; follow-up routing was fixed in PR #4. |
| 2026-12-07 | PR #4 — [fix(deploy): serve Vite SPA for OAuth callback deep links](https://github.com/mhon/crm-dashboard/pull/4) | Merged | Root `vercel.json` enables SPA deep-link fallback; owner confirmed OAuth navigation worked after this change. Later Network evidence showed the catch-all also captured `/api/*`; addressed in Draft PR #5. |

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
- PR: [#3 — fix(auth): recover Google OAuth callback sessions and redirect](https://github.com/mhon/crm-dashboard/pull/3) **merged** on 2026-12-07 at merge commit `555fc602800223412de14c1636fd484e983a9464`. Initial implementation commit: `1874d8f063c5fc93759aae8920e7320161ed37ca`. The Preview deployment for implementation commit `1874d8f` was READY and its build logs confirmed workspace typechecks and frontend/API builds. This was build evidence only, not proof of a working OAuth callback. Subsequent Production deployment from merge commit `555fc602` is READY, but the owner retested and Google sign-in still failed. Follow-up runtime verification found direct requests to `/login` on the Production alias return HTTP 404 from Vercel; see section 10. Do not treat authentication as fixed until the direct callback route and end-to-end sign-in both pass.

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

## 10. Follow-up: Vercel SPA deep-link routing blocks OAuth callback — 2026-12-07

**Owner retest:** After PR #3 was merged and deployed, Google sign-in still returned to the Production /login URL with an implicit-flow hash and did not reach /dashboard. The owner again pasted a full callback URL containing sensitive Supabase and Google credentials. Treat those values as compromised; never repeat or store them.

**Verified deployment evidence:**
- Vercel project: `crm-dashboard`, project ID `prj_KVVhmQbHXZfThrp7dtkwx0W3kkyR`.
- Production deployment: `dpl_6jszLTYXYQ6bxP3raUYwpeWADDBo`, READY, from merge commit `555fc602800223412de14c1636fd484e983a9464`.
- Production domain `crm-dashboard-omega-umber.vercel.app` is attached as an alias to that deployment.
- Fetching Production `/` returned HTTP 200 and the Vite SPA HTML.
- Fetching Production `/login` returned HTTP 404 with `x-vercel-error: NOT_FOUND`.
- Fetching the deployment's unique hostname `/login` also returned HTTP 404, while its root returned HTTP 200.
- This explains why the browser's OAuth callback hard navigation to `/login` can fail before React/AuthProvider starts. The previous PR #3 hash recovery code cannot run when Vercel serves a platform 404 instead of the SPA entry point.
- No Production settings, aliases, environment variables, Supabase settings, Google settings, or live deployment were changed during this investigation.

**Current follow-up branch:**
- Branch: `fix/vercel-spa-oauth-callback-routing-2026-12-07`
- Base: `main` at `555fc602800223412de14c1636fd484e983a9464`.
- Vercel build logs showed the deployment entrypoint is repository root (`.`), so a config nested under `artifacts/crm` was not loaded. That initial Preview remained 404 for `/login` and `/dashboard`.
- Corrected the config location: root-level `vercel.json` now defines a catch-all rewrite to `/index.html`; the misplaced nested config was removed.
- Latest branch commit after correction: `5a10916680ee5b0ddb3824ce55e45a63ea64bfd2` (root config commit `5405b22b000cc24ca00c0e663d5fbe7d1e7b3ad6`, followed by removal of nested config).
- PR #4 — [fix(deploy): serve Vite SPA for OAuth callback deep links](https://github.com/mhon/crm-dashboard/pull/4) — merged on 2026-12-07 at merge commit `ffcd6810d36a4eb876eb3456d2929fb0d2e6a7d3`. Preview for the initial nested-config commit `abb2aa9` was READY but routes remained 404. Correct root-config Preview `dpl_GnPfPXM78JCNbf7Se3NyM6W6E3VA` is READY at `https://crm-dashboard-1izb06f3t-raymond-bastasas-projects.vercel.app`; direct `/`, `/login`, `/dashboard`, and `/customers/example` requests returned HTTP 200 with SPA HTML, and an existing JS asset returned HTTP 200 with JavaScript content. This verifies route fallback on the Preview deployment only. Latest docs commit `68abc2e9d73b7b79efebf6d05b5738c209606f12` has another deployment queued at checkpoint time. End-to-end OAuth on Preview remains pending. Do not merge or promote without owner approval.
- Next validation: ensure Vercel recognizes this config at the configured project root; build a Preview; verify direct HTTP requests to `/login`, `/dashboard`, `/customers/example`, and a static asset return the expected SPA HTML/asset content; then test Google OAuth end-to-end on Preview. Do not test using or reuse exposed credentials.
- The auth callback flow remains unverified until the browser is redirected to `/dashboard` and the URL contains no OAuth token fragment.


## 11. CRM API repair workstream — historical checkpoint (superseded)

The original PR #5 workstream is complete and merged. See the **Current verified checkpoint** at the top of this file for the authoritative current state, including the Render service creation and first-build failure. Do not use the old PR state or old base commit as current status.
