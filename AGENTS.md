# AGENTS.md — CRM Dashboard Project Rules

This file is mandatory guidance for every human or AI contributor working in this repository.

## 1. Mandatory session start

Before changing code, configuration, infrastructure, or documentation:

1. Read `AGENTS.md` completely.
2. Read `RESUME_PROMPT.md` completely.
3. Inspect the current GitHub repository state; do not rely on a prior chat summary.
4. Check the default branch, recent commits, all open PRs, recently merged/closed PRs, and relevant CI checks.
5. Inspect the latest relevant deployment evidence when tools/access permit.
6. Compare the live repository state with the checkpoint in `RESUME_PROMPT.md`. GitHub is authoritative if the checkpoint is stale.
7. Identify the next smallest safe task. Do not repeat work already merged or verified.

If any required source, permission, or evidence is unavailable, state that limitation. Never invent repository state, CI results, deployment status, secrets, or completed work.

## 2. Project purpose and deployment recovery

CRM Dashboard is a full-stack CRM application:

- Frontend: `artifacts/crm` (React, Vite, TypeScript).
- Backend: `artifacts/api-server` (Express 5 / Node.js).
- Database and authentication: Supabase.
- Workspace/package manager: pnpm.

The repository contains Replit artifact configuration for a separate web frontend and API service. This is evidence of the intended Replit architecture, not proof that a currently accessible Replit deployment exists. The owner has lost access to Replit projects on the Starter plan and is migrating away from dependence on Replit.

Current deployment recovery goal: restore the complete application using GitHub and accessible hosting, investigating Vercel for the frontend and API where technically appropriate. Do not assume that deploying the static frontend also deploys the Express API.

## 3. Non-negotiable safety and approval rules

- **Never merge a PR without the repository owner's explicit approval.**
- **Never change Production Vercel settings, Production environment variables, production data, Supabase schema/policies, OAuth provider settings, DNS, or live infrastructure without explicit approval.**
- Do not trigger a Production deployment or promote a deployment without explicit approval.
- Preview-first: implement and verify changes in an isolated branch/Preview environment wherever possible.
- Never expose, print, commit, or place secrets in documentation, source control, logs, screenshots, or chat. This includes Supabase service-role keys, OAuth client secrets, access tokens, and private credentials.
- Frontend/browser code may use only public Supabase anon/publishable credentials. Never expose service-role credentials to the browser.
- Do not run `supabase-setup.sql` against an existing or production database. It contains sample data and broad authenticated-user policies.
- Do not claim a security boundary exists unless middleware, route usage, Supabase RLS, and runtime behavior have been inspected.
- Every `/api/*` application/data route must require a verified Supabase user. Keep only the liveness health probe public; mount authentication centrally so new routers are protected by default.
- API CORS must use exact configured frontend origins (`CORS_ORIGINS`), not an unrestricted wildcard. Synthetic API authentication is permitted only for the exact `Bearer dev-token` value when `ALLOW_DEV_AUTH_BYPASS=true` and `NODE_ENV` is not `production`.
- Treat any synthetic/development authentication bypass as prohibited in production. Verify all bypass paths, including exact and partial token matching.
- Preserve existing user data and working authentication unless a separately approved migration requires otherwise.
- No paid hosting or subscription is assumed to be acceptable. Present free-tier limitations and alternatives before recommending a paid dependency; do not create paid infrastructure without approval.

## 4. Branch and pull request workflow

For every implementation or documentation task:

1. Refresh main and inspect its latest commit.
2. Create a focused branch from the current default branch.
3. Make the smallest coherent change; avoid unrelated refactors.
4. Add or update tests where appropriate.
5. Run the relevant typecheck, lint, tests, and production build. Record exact commands and outcomes. Do not mark skipped checks as passed.
6. Review the diff for secrets, generated-file churn, regressions, and scope creep.
7. Update `RESUME_PROMPT.md` with the branch, PR, changed files, validation evidence, unresolved risks, and next steps **in the same PR**.
8. Update `AGENTS.md` in the same PR only when permanent project rules or architecture guidance change.
9. Open a PR against the default branch. Prefer Draft while validation or design remains incomplete.
10. Include in the PR body: purpose, changes, risk, tests, deployment impact, approvals needed, and explicit statement of whether Production was changed (normally no).
11. Do not merge unless the owner explicitly approves.
12. After merge, verify the merge commit, CI, and deployment evidence; then refresh `RESUME_PROMPT.md` on the default branch in a follow-up documentation PR if the merged PR could not contain its final merge/CI evidence. Never silently leave a stale checkpoint.

PR number is assigned by GitHub. Never predict or reuse a PR number.

## 5. Documentation is part of completion

A code change is not considered handed off until the documentation is current.

- `AGENTS.md`: stable contributor rules, safety constraints, architecture conventions, and mandatory workflow.
- `RESUME_PROMPT.md`: volatile operational checkpoint and copy/paste instructions for the next AI Agent.
- Update the resume checkpoint for every PR, including Draft PRs, revisions, merges, closures, CI results, and deployment changes.
- Distinguish clearly between: verified, reported by owner, inferred, pending, blocked, and not checked.
- Record commit SHAs and PR links where known.
- Never state that a deployment or test passed based only on source inspection.

## 6. Architecture and configuration conventions

- Keep frontend and API responsibilities explicit.
- The frontend uses `VITE_API_URL` as the API base URL. If unset or incorrect, requests may resolve against the frontend origin and return 404.
- The API source mounts its routers under `/api`; dashboard endpoints include:
  - `GET /api/dashboard/summary`
  - `GET /api/dashboard/recent-orders`
  - `GET /api/dashboard/order-status-breakdown`
- The API service uses `SUPABASE_URL` and `SUPABASE_ANON_KEY`, forwarding the caller's bearer token so Supabase RLS can apply.
- The frontend Vite config maps `SUPABASE_URL` and `SUPABASE_ANON_KEY` to browser-side Vite variables at build time. Verify the values belong to the intended same Supabase project.
- Do not hardcode deployment URLs, credentials, or environment-specific secrets in source.
- Before selecting a Vercel serverless migration, inspect Express compatibility, runtime limits, streaming/background behavior, route paths, CORS, and deployment/build configuration. Do not assume a mechanical rewrite is safe.

## 7. Security review requirements

Before exposing API endpoints publicly, inspect:

- Authentication middleware and whether it is actually mounted globally or per route.
- Authorization and role checks on every sensitive route.
- Development token/session bypasses and production behavior.
- Supabase RLS policies, tenant/owner model, and whether data is shared across authenticated users.
- CORS and allowed origins.
- Input validation, error handling, logging, and secret handling.

The bootstrap SQL currently documents broad authenticated-user access to shared workspace rows; this is not per-user or multi-tenant isolation. Treat this as a known design limitation until verified otherwise.

## 8. Reporting standard

Every status report must separate:

- **Verified:** directly confirmed by GitHub, CI, deployment, or runtime evidence.
- **Owner-reported:** user observation not independently reproduced.
- **Inferred:** plausible conclusion with supporting evidence, but not verified.
- **Pending/blocked:** work still required.
- **Not checked:** no evidence collected.

Use concise, actionable steps. Ask only for credentials or access through secure platform flows; never ask the owner to paste secrets into chat.
