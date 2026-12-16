# AVERIQO TECHNOLOGIES — Full-Stack Corporate SaaS Platform & Admin CMS

**Tagline:** *Intelligent Products. Limitless Possibilities.*

AVERIQO TECHNOLOGIES is a product-based SaaS technology platform featuring a futuristic Three.js-powered corporate website, dynamic MongoDB/Mongoose CMS, Lead & Demo CRM, and a 31-module RBAC-protected Administration Dashboard.

---

## Core Products

| Product | Category | Theme | Reference App |
| --- | --- | --- | --- |
| **Scholastica ERP** | School Management ERP Software | Electric Blue & Indigo | https://scholastica-erp-in85.vercel.app/ |
| **Workventory** | HRMS & Workforce Management Software | Emerald Green & Teal | https://workventory-frontend.vercel.app/ |

The product catalog, feature matrices, pricing tiers, solutions, blog, case studies, testimonials, FAQs, product updates, careers, navigation menus, SEO metadata, and dynamic `/p/[slug]` pages are all stored in MongoDB and manageable live through `/admin`.

---

## Technology Stack

- **Public & Admin Frontend:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion (`motion`), Three.js / React Three Fiber / Drei, GSAP ScrollTrigger, Lucide React, React Hook Form + Zod, TanStack Query, TanStack Table v9, Recharts, `@dnd-kit`.
- **Backend API:** Express 5 (`server/app.ts` & `server/index.ts`), mounted natively in Next.js via `/app/api/[[...slug]]/route.ts` and runnable standalone for Docker deployments.
- **Database:** MongoDB + Mongoose 9 (`MONGODB_URI` in production; automatic `mongodb-memory-server` fallback during local dev/test if `MONGODB_URI` is unset).
- **Security:** Argon2id password hashing, HMAC-SHA256 hashed HTTP-only session cookies (`SameSite=None; Secure; Partitioned` over HTTPS), CSRF header/origin validation, Helmet, Express Rate Limiting, TOTP 2FA (`otpauth` + `qrcode`), HTML/XSS sanitization, CSV formula-injection neutralization, path-confined media storage, and Cloudflare Turnstile support.

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` (all values are optional in local dev; leaving `MONGODB_URI` blank automatically boots an in-memory MongoDB instance and seeds product/CMS baseline data):
   ```bash
   cp .env.example .env.local
   ```
3. **Run development server:**
   ```bash
   npm run dev
   ```
   - Public Website: `http://localhost:3000`
   - Admin Panel: `http://localhost:3000/admin`
   - Admin Login / Initial Bootstrap: `http://localhost:3000/admin/login`
4. **Verify types, tests, lint, and production build:**
   ```bash
   npx tsc --noEmit
   npm test
   npm run lint
   npm run build
   ```

---

## First-Time Admin Setup (`/admin/login`)

For security, **no default administrator password is seeded**. When the database has zero admin users:

1. Navigate to `/admin/login`.
2. Complete the **Initial Super Administrator Setup** form (name, email, and a password of at least 10 characters).
3. Submit to atomically create the `super_admin` account, start an authenticated session, and unlock all 31 Admin Sidebar modules.

---

## Project Structure

```text
├── app/                     # Next.js App Router public pages, /p/[slug], /admin/*, & /api/[[...slug]]
├── components/              # Public Three.js/UI components, CMS PageSectionRenderer, & Admin UI components
├── lib/                     # API client, services, types, and shared Zod validation schemas
├── server/                  # Express 5 app, Mongoose models, seed script, security/storage/email helpers, routes
├── tests/                   # Vitest + Supertest API & RBAC integration suite
├── nginx/                   # Production reverse-proxy configuration
├── docs/                    # API, Deployment, Admin User Guide, and Testing documentation
├── Dockerfile.frontend      # Next.js standalone container image
├── Dockerfile.backend       # Standalone Express API container image (Node 22)
└── docker-compose.yml       # Full stack: MongoDB + Express Backend + Next.js Frontend + Nginx
```

---

## Documentation

- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Admin User Guide](./docs/ADMIN_USER_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [Testing Report](./docs/TESTING_REPORT.md)
