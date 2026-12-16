# AVERIQO TECHNOLOGIES — REST API Documentation

**Base URL (Same-Origin):** `/api`  
**Standalone Backend Base URL:** `http://localhost:4000/api`

All mutating requests (`POST`, `PUT`, `DELETE`) carry CSRF verification when a session cookie is present (same-origin `Origin`/`Host` match or `X-Requested-With: XMLHttpRequest` header). Admin endpoints require the `averiqo_session` HTTP-only cookie and enforce granular RBAC permissions (`module:read` / `module:write`).

---

## 1. Authentication & Session Security (`/api/auth`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/auth/setup-status` | Public | Returns `{ needsSetup: boolean }` indicating if zero admin users exist. |
| `POST` | `/api/auth/setup` | Public (1st user only) | Atomically creates the first `super_admin` account (min 10-char password) and sets the session cookie. Returns `409` once any user exists. |
| `POST` | `/api/auth/login` | Public | Authenticates email + Argon2id password (+ `totpCode` if 2FA enabled). Returns `{ requires2FA: true }` on step 1 if 2FA is active. |
| `POST` | `/api/auth/logout` | Cookie | Revokes the active session document in MongoDB and clears the session cookie. |
| `GET` | `/api/auth/me` | Admin | Returns the signed-in admin profile, role, permissions, and `twoFactorEnabled`. |
| `POST` | `/api/auth/forgot-password` | Public | Generates a 30-minute opaque reset token and emails the reset URL if the account is active. |
| `POST` | `/api/auth/reset-password` | Public | Verifies token, hashes new password with Argon2id, and revokes existing sessions. |
| `POST` | `/api/auth/2fa/setup` | Admin | Generates a TOTP secret and QR Data URL (`otpauth`). |
| `POST` | `/api/auth/2fa/enable` | Admin | Verifies a 6-digit TOTP code and enables 2FA for the current admin. |
| `POST` | `/api/auth/2fa/disable` | Admin | Disables 2FA and clears the stored secret for the current admin. |
| `GET` | `/api/auth/sessions` | Admin | Lists active non-expired sessions for the current admin. |
| `DELETE` | `/api/auth/sessions/:id` | Admin | Revokes a specific active session owned by the current admin. |

---

## 2. Public Content & Lead Intake (`/api`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check (`{ status: 'ok', service: 'averiqo-api' }`). |
| `GET` | `/api/site-config` | Public site settings (secrets omitted), homepage config, navigation menus, SEO map, and Three.js settings. |
| `GET` | `/api/products` | Lists published products sorted by `sortOrder`. |
| `GET` | `/api/products/:slug` | Returns published product detail, `featureDetails`, and `pricingPlans`. |
| `GET` | `/api/solutions` | Lists published solutions. |
| `GET` | `/api/solutions/:slug` | Returns a single published solution by slug. |
| `GET` | `/api/pages/:slug` | Returns a published CMS Page Builder page with ordered `sections`. |
| `GET` | `/api/blog` | Lists published blog articles. |
| `GET` | `/api/blog/:slug` | Returns a published blog post by slug. |
| `GET` | `/api/case-studies` | Lists published and approved case studies. |
| `GET` | `/api/testimonials` | Lists published and verified testimonials. |
| `GET` | `/api/faqs` | Lists published FAQs ordered by `sortOrder`. |
| `GET` | `/api/product-updates` | Lists published product release notes / changelog entries. |
| `GET` | `/api/statistics` | Lists verified KPI statistics. |
| `GET` | `/api/careers` | Lists open job postings. |
| `GET` | `/api/team` | Lists published leadership & team profiles. |
| `GET` | `/api/seo?path=...` | Returns SEO metadata for a specific path or all configured SEO records. |
| `GET` | `/api/public/media/:filename` | Serves uploaded public media assets with long-lived immutable cache headers. |
| `POST` | `/api/analytics/event` | Records privacy-safe analytics events (`page_view`, `product_click`, etc.) with hashed session fingerprint. |
| `POST` | `/api/leads/demo` | Validates Zod demo schema + optional Turnstile token, creates `Lead` & `DemoRequest`, logs analytics, and sends confirmation email. |
| `POST` | `/api/leads/contact` | Validates contact form + optional Turnstile token, creates `Lead`, and emails acknowledgement. |
| `POST` | `/api/support/tickets` | Creates a priority support ticket inside the unified Lead pipeline. |
| `POST` | `/api/careers/applications` | Accepts JSON or `multipart/form-data` (PDF/DOC/DOCX `resume` up to 5 MB stored in private storage) and creates `JobApplication`. |

---

## 3. Admin CMS & Content Management (`/api/admin`)

### Pages, Page Builder & Homepage
- `GET /api/admin/pages` (`pages:read`) — List all CMS pages & revision counts.
- `POST /api/admin/pages` (`pages:write`) — Create a CMS page.
- `PUT /api/admin/pages/:id` (`pages:write`) — Update page metadata/sections and push prior section snapshot to `revisions` (up to 15 revisions).
- `POST /api/admin/pages/:id/duplicate` (`pages:write`) — Clone an existing page as a draft copy.
- `DELETE /api/admin/pages/:id` (`pages:write`) — Permanently delete a CMS page.
- `GET /api/admin/homepage` (`pages:read`) & `PUT /api/admin/homepage` (`pages:write`) — Read/update dynamic homepage hero, trust badges, showcase flags, and footer CTA.

### Products, Features, Pricing & Solutions
- `GET/POST/PUT/DELETE /api/admin/products(/:id)` (`products:read|write`) — Full product catalog CRUD (DELETE archives status to `archived`).
- `GET/POST/PUT/DELETE /api/admin/product-features(/:id)` (`products:read|write`) — Modular feature matrix items per product.
- `GET/POST/PUT/DELETE /api/admin/pricing(/:id)` (`products:read|write`) — SaaS pricing plans per product.
- `GET/POST/PUT/DELETE /api/admin/solutions(/:id)` (`solutions:read|write`) — Industry & enterprise solution records.

### Editorial, Social Proof & Team
- `GET/POST/PUT/DELETE /api/admin/blog(/:id)` (`content:read|write`) — HTML-sanitized Rich Text blog editor with automatic revision history (`revisions` up to 10 snapshots).
- `GET/POST/DELETE /api/admin/taxonomy(/:id)` (`content:read|write`) — Blog categories and tags.
- `GET/POST/PUT/DELETE /api/admin/case-studies(/:id)` (`content:read|write`)
- `GET/POST/PUT/DELETE /api/admin/testimonials(/:id)` (`content:read|write`)
- `GET/POST/PUT/DELETE /api/admin/faqs(/:id)` (`content:read|write`)
- `GET/POST/PUT/DELETE /api/admin/updates(/:id)` (`content:read|write`)
- `GET/POST/DELETE /api/admin/statistics(/:id)` (`content:read|write`)
- `GET/POST/PUT/DELETE /api/admin/team(/:id)` (`content:read|write`)

### Navigation & Media Library
- `GET /api/admin/navigation` (`pages:read`) & `PUT /api/admin/navigation/:location` (`pages:write`) — Manage `header`, `footer_products`, and `footer_company` menus.
- `GET /api/admin/media` (`media:read`), `POST /api/admin/media` (`media:write`, multipart `file` up to 10 MB), `DELETE /api/admin/media/:id` (`media:write`).

---

## 4. Admin CRM, Demos & Recruitment (`/api/admin`)

- `GET /api/admin/dashboard?range=30d&from=...&to=...` (`dashboard:read`) — Aggregated KPIs, 6-month enquiry/demo buckets, product-wise breakdown, conversion pipeline, lead sources, and live activity widgets.
- `GET /api/admin/demos` (`crm:read`) & `PUT /api/admin/demos/:id` (`crm:write`) — Updates demo status, specialist assignment, meeting link, and reschedule history. Returns `409` on specialist double-booking unless `ignoreConflict: true`.
- `GET /api/admin/enquiries` (`crm:read`) — Filtered list of contact enquiries and support tickets.
- `GET /api/admin/leads` (`crm:read`), `POST /api/admin/leads` (`crm:write`), `PUT /api/admin/leads/:id` (`crm:write`), `DELETE /api/admin/leads/:id` (`crm:write`, soft archive).
- `POST /api/admin/leads/:id/notes` (`crm:write`) — Prepends timestamped internal follow-up notes.
- `GET /api/admin/leads/export?format=csv|xls` (`crm:read`) — Exports formula-neutralized CSV or Excel SpreadsheetML.
- `GET/POST/PUT/DELETE /api/admin/careers(/:id)` (`careers:read|write`) — Open job postings CRUD.
- `GET /api/admin/applications` (`careers:read`), `PUT /api/admin/applications/:id` (`careers:write`).
- `GET /api/admin/applications/:id/resume` (`careers:read`) — Authenticated download of private candidate resumes.

---

## 5. Admin System, SEO, Analytics & RBAC (`/api/admin`)

- `GET/POST/DELETE /api/admin/seo(/:id)` (`seo:read|write`) — Route-level meta title, description, canonical URL, OpenGraph, and JSON-LD schema overrides.
- `GET /api/admin/analytics` (`analytics:read`) — Internal page view leaderboards, product interest counters, plus GA4/GTM/GSC configuration status.
- `GET/POST /api/admin/email-templates` (`settings:read|write`) — Dynamic subject/HTML templates for confirmations and password resets.
- `GET /api/admin/roles` (`users:read`), `PUT /api/admin/roles/:id` (`users:write`) — View and edit role permission matrices.
- `GET/POST/PUT /api/admin/users(/:id)` (`users:read|write`) — Manage admin users, role assignments, active toggles, and password resets.
- `GET /api/admin/audit-logs` (`dashboard:read`) — Latest 200 security and content audit trail events.
- `GET/PUT /api/admin/settings` (`settings:read|write`) — Brand settings, SMTP configuration, storage settings, Three.js parameters, Turnstile toggles, and security policies (secrets masked as `••••••••` in responses).
