# AVERIQO TECHNOLOGIES — Full-Stack Corporate SaaS Platform & Admin CMS

**Tagline:** *Intelligent Products. Limitless Possibilities.*

AVERIQO TECHNOLOGIES is a decoupled full-stack software platform featuring a Next.js 15 App Router public website with Three.js product ecosystem visualizations, a 31-module RBAC-protected Admin Console (`/admin`), and a standalone Express 5 + TypeScript + MongoDB/Mongoose REST API.

---

## Core Products

| Product | Category | Theme | Reference App |
| --- | --- | --- | --- |
| **Scholastica ERP** | School Management ERP Software | Electric Blue & Indigo | https://scholastica-erp-in85.vercel.app/ |
| **Workventory** | HRMS & Workforce Management Software | Emerald Green & Teal | https://workventory-frontend.vercel.app/ |

---

## Repository Structure

```text
├── frontend/                # Next.js 15 App Router website, Three.js scenes, & /admin console
├── backend/                 # Express 5 + TypeScript + MongoDB/Mongoose REST API & RBAC engine
├── nginx/                   # Reverse-proxy configuration routing /api -> backend & / -> frontend
├── docs/                    # API, Deployment, Admin User Guide, and Testing documentation
├── docker-compose.yml       # Production stack: MongoDB + Backend + Frontend + Nginx
└── package.json             # Workspace orchestrator scripts for dev, build, lint, typecheck, and tests
```

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```
2. **Configure environment variables (optional in dev):**
   - `backend/.env` (from `backend/.env.example`; omitting `MONGODB_URI` starts an in-memory MongoDB server and seeds initial data automatically)
   - `frontend/.env` (from `frontend/.env.example`)
3. **Run both backend (`:4000`) and frontend (`:3000`) concurrently:**
   ```bash
   npm run dev
   ```
   - Public Website: `http://localhost:3000`
   - Admin Console: `http://localhost:3000/admin`
   - Admin Login / Initial Super Admin Setup: `http://localhost:3000/admin/login`
   - Backend Health: `http://localhost:4000/api/health`

---

## Verification Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

---

## Documentation

- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Admin User Guide](./docs/ADMIN_USER_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [Testing Report](./docs/TESTING_REPORT.md)
