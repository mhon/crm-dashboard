# CRM Dashboard + Landing Page (SaaS-ready)

A full-stack Customer Relationship Management (CRM) web app built with **React + Vite**, **Express**, and **Supabase**, designed as a CRM workspace for small businesses, resellers, and online sellers.

Includes a marketing landing page, demo flow, and CRM workspace.

## Deployment

The application has two independently deployed parts:

- **Frontend:** React + Vite static app. Vite writes the production build to `artifacts/crm/dist/public`.
- **API:** Express 5 service. Deploy `artifacts/api-server` as a separate Node.js service and set the frontend's `VITE_API_URL` to that service's base URL.

For the full Vercel + Supabase configuration, OAuth callback instructions, security notes, and a safe verification checklist, see [docs/DEPLOYMENT_AUDIT.md](docs/DEPLOYMENT_AUDIT.md).

### Vercel frontend

Compare the Vercel project settings with:

- Root Directory: `./`
- Install Command: `pnpm install`
- Build Command: `pnpm run build`
- Output Directory: `artifacts/crm/dist/public`

Required frontend build environment variables:

- `SUPABASE_URL`: URL of the intended Supabase project.
- `SUPABASE_ANON_KEY`: public anon/publishable key from the same Supabase project.
- `VITE_API_URL`: base URL of the separately deployed Express API.

The current Vite config maps `SUPABASE_URL` and `SUPABASE_ANON_KEY` to the frontend's `VITE_SUPABASE_*` values at build time. Do not add service-role keys or other privileged secrets to frontend variables.

### API service

Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` on the API service, using the same Supabase project as the frontend. Set the service's port according to its hosting platform. Verify `/api/healthz` after deployment.

### Supabase database

The checked-in `supabase-setup.sql` is an initial bootstrap script. It creates sample data and policies that permit all authenticated users to access all rows. It is not a multi-tenant isolation model and must not be rerun against an existing production database. Review [the deployment audit](docs/DEPLOYMENT_AUDIT.md) before applying any database changes.

## Local development

Requirements: Node.js and pnpm.

```bash
pnpm install

# Start the API server
pnpm --filter @workspace/api-server run dev

# Start the frontend in a second terminal
pnpm --filter @workspace/crm run dev
```

The frontend's Vite development server proxies `/api` to the local API server. Local synthetic developer sign-in is development-only and is disabled in production builds.

## Useful scripts

```bash
pnpm run typecheck
pnpm run build
```

## Project structure

```
artifacts/
  crm/          # React + Vite frontend
  api-server/   # Express API service
lib/
  api-spec/     # OpenAPI source
  api-client-react/
  api-zod/
supabase-setup.sql
docs/
  DEPLOYMENT_AUDIT.md
```

## License

MIT
