# CRM Dashboard + Landing Page (SaaS-ready)

A full-stack Customer Relationship Management (CRM) web app built with **React + Vite**, **Express**, and **Supabase**, designed as a **SaaS-ready product for small businesses, resellers, and online sellers**.

Includes a **marketing landing page, demo flow, and conversion-focused UI**.

![CRM Dashboard](https://img.shields.io/badge/Stack-React%20%2B%20Vite%20%2B%20Supabase-blue)
![SaaS Ready](https://img.shields.io/badge/Product-SaaS%20Ready-purple)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌐 Live Demo Flow

- 🏠 Landing Page → explains product value
- ▶️ Watch Demo → five short MP4 clips (about 40 seconds total)
- 🔐 Login / Register → Supabase authentication
- 📊 Dashboard → CRM system (customers, orders, revenue)

## 🖼️ Website Screenshots

These screenshots show the current website and core CRM experience.

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Landing Page — Features</strong><br />
      <img src="attached_assets/image_1791464968210.png" alt="CRM landing page features section" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Watch Demo — Product Videos</strong><br />
      <img src="attached_assets/image_1791465033169.png" alt="CRM product demo page with video player and clip selector" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Start Free — Sign In / Register</strong><br />
      <img src="attached_assets/image_1791465063249.png" alt="CRM sign-in and registration screen" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>CRM Dashboard</strong><br />
      <img src="attached_assets/image_1791465111888.png" alt="CRM dashboard showing revenue, orders, customers, and recent activity" width="100%" />
    </td>
  </tr>
</table>

### CRM Modules

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Analytics</strong><br />
      <img src="attached_assets/image_1791465307249.png" alt="CRM Analytics dashboard with revenue, pipeline, and win-rate metrics" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Companies</strong><br />
      <img src="attached_assets/image_1791465332329.png" alt="CRM Companies page with company records and search" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Leads</strong><br />
      <img src="attached_assets/image_1791465350018.png" alt="CRM Leads page with lead records and statuses" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Customers</strong><br />
      <img src="attached_assets/image_1791465366366.png" alt="CRM Customers page with customer records and contact details" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Tasks</strong><br />
      <img src="attached_assets/image_1791465383553.png" alt="CRM Tasks page with task status and due date" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Workflows</strong><br />
      <img src="attached_assets/image_1791465404867.png" alt="CRM Workflows page with active automations and test-run actions" width="100%" />
    </td>
  </tr>
</table>

## 🚀 Features

### 🧲 Landing Page (Marketing Layer)
- Hero Section:
  - "Track Customers, Orders, and Profits in One Dashboard"
  - CTA buttons: **Start Free / Watch Demo**
- Modern responsive UI (mobile-first)
- Sections:
  - Features overview
  - Pricing plans
  - About / Company mission
  - Footer (contact + links)
- Five sequential MP4 demo clips (about 40 seconds total)

### 🔐 Authentication
- Email/password login and registration via **Supabase Auth**
- Protected dashboard routes — unauthenticated users are redirected to login
- Session persistence across page refreshes
- Local synthetic developer sign-in is restricted to development builds

### 📊 CRM Dashboard
- Summary cards: total customers, total orders, total revenue, new customers this month
- Recent orders table
- Order status breakdown (pending / paid / shipped)

### 👥 Customers
- List all customers with **live search** (by name or email)
- Create, edit, and delete customers
- Customer detail page with their orders and notes

### 📦 Orders Module
- List all orders with **filter by status** (pending / paid / shipped)
- Create, edit, delete orders
- Update order status inline
- Orders linked to customers

### 📝 Notes
- Add and delete notes per customer
- Displayed on the customer detail page

## 💰 SaaS Monetization Model (Planned)

- Free tier (limited customers/orders)
- Pro plan
- Premium features:
  - analytics dashboard
  - export reports
  - unlimited records

---

## 🧠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Routing | wouter |
| State / Data | TanStack Query (React Query) |
| Forms | react-hook-form + Zod |
| Backend | Express 5 (Node.js) |
| Database & Auth | Supabase (PostgreSQL + Auth) |
| API Contract | OpenAPI 3.1 → Orval codegen |
| Package Manager | pnpm workspaces |

---

## 📁 Project Structure

```
├── artifacts/
│   ├── crm/                    # React + Vite frontend
│   │   └── src/
│   │       ├── pages/          # login, dashboard, customers, orders, customer-detail
│   │       ├── components/     # layout (sidebar), shadcn/ui components
│   │       ├── contexts/       # AuthContext (Supabase session)
│   │       └── lib/            # Supabase client
│   └── api-server/             # Express API server
│       └── src/
│           ├── routes/         # customers, orders, notes, dashboard, health
│           └── lib/            # Supabase server client, logger
├── lib/
│   ├── api-spec/               # OpenAPI spec (source of truth)
│   ├── api-client-react/       # Generated React Query hooks (Orval)
│   └── api-zod/                # Generated Zod schemas (Orval)
└── supabase-setup.sql         # Initial Supabase bootstrap script
```

---

## 🗄 Database Schema

The initial `supabase-setup.sql` bootstrap script creates:

```sql
customers (id, name, email, phone, created_at)
orders    (id, customer_id, product_name, amount, status, created_at)
notes     (id, customer_id, text, created_at)
```

The bootstrap script enables RLS but its policies allow all authenticated users to access all rows. It is therefore a shared-workspace policy, not per-user or multi-tenant isolation. Do not run it against an existing production database as a troubleshooting step. Review [the deployment and security audit](docs/DEPLOYMENT_AUDIT.md) before making database changes.

---

## Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/) — `npm install -g pnpm`
- A [Supabase](https://supabase.com) project

### 2. Clone the repo

```bash
git clone https://github.com/mhon/crm-dashboard.git
cd crm-dashboard
pnpm install
```

### 3. Set environment variables

Create a `.env` file or set these as environment secrets:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Use the URL and public anon/publishable key from the same Supabase project. Never expose a service-role key to the browser.

### 4. Set up Supabase tables

For a new disposable development project only, review `supabase-setup.sql` before running it in the Supabase SQL Editor. It inserts sample data and creates broad authenticated-user policies. Do not rerun it on an existing production database.

Also go to **Authentication → Providers → Email** and ensure email sign-in is enabled if you want to use email/password authentication.

### 5. Run the app

```bash
# Start the API server
ALLOW_DEV_AUTH_BYPASS=true pnpm --filter @workspace/api-server run dev

# Start the frontend in a second terminal
pnpm --filter @workspace/crm run dev
```

Open the frontend URL printed by Vite in your browser.

---

## 📦 API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/healthz` | Health check |
| GET | `/api/customers` | List customers (supports `?search=`) |
| POST | `/api/customers` | Create customer |
| PATCH | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |
| GET | `/api/orders` | List orders (supports `?status=`, `?customer_id=`) |
| POST | `/api/orders` | Create order |
| PATCH | `/api/orders/:id` | Update order |
| DELETE | `/api/orders/:id` | Delete order |
| GET | `/api/notes` | List notes (supports `?customer_id=`) |
| POST | `/api/notes` | Create note |
| DELETE | `/api/notes/:id` | Delete note |
| GET | `/api/dashboard/summary` | Summary stats |
| GET | `/api/dashboard/recent-orders` | Recent orders |
| GET | `/api/dashboard/order-status-breakdown` | Status counts |

---

## Scripts

```bash
pnpm run typecheck
pnpm run build
pnpm --filter @workspace/api-spec run codegen
```

---

## 🌍 Deployment

The application has two independently deployed parts:

- **Frontend:** React + Vite static app. Vite writes the production build to `artifacts/crm/dist/public`.
- **API:** Express 5 service. Deploy `artifacts/api-server` as a separate Node.js service and set the frontend's `VITE_API_URL` to that service's base URL.

For the full Vercel + Supabase configuration, Google OAuth callback instructions, security findings, and safe verification checklist, see [docs/DEPLOYMENT_AUDIT.md](docs/DEPLOYMENT_AUDIT.md).

### Vercel frontend

Compare the Vercel project settings with:

- Root Directory: repository root (`./`)
- Install Command: `pnpm install`
- Build Command: `pnpm run build`
- Output Directory: `artifacts/crm/dist/public`

Required frontend build environment variables:

- `SUPABASE_URL`: URL of the intended Supabase project.
- `SUPABASE_ANON_KEY`: public anon/publishable key from the same Supabase project.
- `VITE_API_URL`: base URL of the separately deployed Express API.

The current Vite config maps `SUPABASE_URL` and `SUPABASE_ANON_KEY` to the frontend's `VITE_SUPABASE_*` values at build time. Do not put service-role keys or other privileged secrets in frontend variables.

### API service

For local-only synthetic login, start the API with `ALLOW_DEV_AUTH_BYPASS=true` while `NODE_ENV=development`; never set this variable on a hosted/production service. The backend accepts only the exact `Bearer dev-token` value under this explicit non-production opt-in.

Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` on the API service, using the same Supabase project as the frontend. Set `CORS_ORIGINS` to a comma-separated list of exact frontend origins. Verify `/api/healthz` after deployment. The root `render.yaml` is a **free-plan, manual-sync blueprint template** with auto-deploy disabled; it does not create a service until you explicitly sync it in Render. After Render creates the service, set its HTTPS origin as `VITE_API_URL` in Vercel Preview first. Do not change Production `VITE_API_URL` until Preview validation and separate approval.

### Supabase database

The checked-in `supabase-setup.sql` is an initial bootstrap script with sample rows and broad authenticated-user policies. It is not a multi-tenant isolation model and must not be rerun against an existing production database. Review the audit before applying database changes.

---

## 📄 License

MIT
