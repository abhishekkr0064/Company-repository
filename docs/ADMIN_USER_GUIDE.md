# AVERIQO TECHNOLOGIES — Admin Panel User Guide

Access the administration suite at `/admin` (authentication at `/admin/login`).

---

## 1. Initial Setup & Sign-In (`/admin/login`)

- **First-Run Bootstrap:** On a fresh database with zero users, `/admin/login` automatically renders the **Create Super Administrator** screen. Enter your name, email, and a password (minimum 10 characters) to claim ownership of the workspace.
- **2FA Sign-In:** When Two-Factor Authentication is enabled on your account, entering valid credentials displays a 6-digit authenticator code prompt.
- **Password Recovery:** Use **Forgot Password** to send an opaque 30-minute reset link to your admin email via SMTP.

---

## 2. All 31 Admin Sidebar Modules

### Overview & Website Builder
1. **Dashboard (`/admin`)** — Live MongoDB KPIs (products, enquiries, new leads, demo requests, pending follow-ups, converted leads, blogs, job applications, page views), date range filters (Today, 7d, 30d, This Month, Last Month, Custom), Recharts analytics, and live activity widgets.
2. **Website Management (`/admin/pages`)** — Create, publish/unpublish, duplicate, and manage all CMS pages.
3. **Homepage Management (`/admin/homepage`)** — Edit hero badges, headlines, subheadings, CTAs, trust highlights, and visibility toggles for live homepage sections.
4. **Page Builder (`/admin/page-builder`)** — Drag-and-drop (`@dnd-kit`) visual section composer supporting 16 reusable block types, live JSON/field editing, and 15-version revision snapshots.

### Products & Commercial Catalog
5. **Products (`/admin/products`)** — Manage Scholastica ERP, Workventory, and unlimited future SaaS products (themes, badges, screenshots, feature lists, status).
6. **Product Features (`/admin/product-features`)** — Granular capability breakdowns mapped to each product slug.
7. **Product Pricing (`/admin/pricing`)** — Tiered plans, billing cadence, feature checklists, and CTA links per product.
8. **Solutions (`/admin/solutions`)** — Industry-vertical solution pages for schools, academies, enterprises, and corporate HR teams.

### Lead Pipeline & CRM
9. **Demo Requests (`/admin/demos`)** — Assign product specialists, confirm/reschedule demos with automatic specialist slot conflict detection (`409` warning), add meeting links, and track reschedule history.
10. **Contact Enquiries (`/admin/enquiries`)** — Unified inbox for contact form enquiries and priority support tickets.
11. **Lead Management (`/admin/leads`)** — Full CRM with table view, interactive stage Kanban board, manual lead creation, follow-up notes timeline, and formula-safe CSV / Excel export.

### Content, Social Proof & Recruitment
12. **Blog Management (`/admin/blog`)** — Rich text HTML editor (sanitized server-side), read-time/SEO metadata, and 10-version revision history.
13. **Categories and Tags (`/admin/taxonomy`)** — Organize blog categories and tags.
14. **Case Studies (`/admin/case-studies`)** — Customer deployment stories and verified outcomes.
15. **Testimonials (`/admin/testimonials`)** — Verified client quotes tied to products.
16. **FAQs (`/admin/faqs`)** — Ordered Q&A entries across General, Scholastica ERP, and Workventory.
17. **Product Updates (`/admin/updates`)** — Versioned changelogs and release announcements.
18. **Careers (`/admin/careers`)** — Open job postings with department, location, type, and active toggles.
19. **Job Applications (`/admin/applications`)** — Candidate pipeline (`Applied` -> `Shortlisted` -> `Interview` -> `Offer` -> `Hired`/`Rejected`) with authenticated private resume downloads.
20. **Team Members (`/admin/team`)** — Executive and engineering leadership bios.

### Assets, Growth & System Administration
21. **Media Library (`/admin/media`)** — Upload images/PDFs (`<= 10 MB`), filter by folder, copy public URLs, and delete unused assets.
22. **Navigation Management (`/admin/navigation`)** — Configure header and footer link trees dynamically.
23. **SEO Management (`/admin/seo`)** — Per-route meta titles, descriptions, canonical URLs, OG tags, and structured JSON-LD overrides.
24. **Analytics (`/admin/analytics`)** — Page-view traffic breakdown, product interest counts, and GA4/GTM integration view.
25. **Email Templates (`/admin/email-templates`)** — Customize automated HTML templates (`demo_confirmation`, `contact_acknowledgement`, `application_received`, `password_reset`).
26. **Users and Roles (`/admin/users`)** — Create team accounts and manage permissions across the 6 built-in RBAC roles (`super_admin`, `admin`, `editor`, `sales_manager`, `hr_manager`, `analyst`).
27. **Activity Logs (`/admin/activity-logs`)** — Immutable audit trail of authentication events, CMS edits, CRM updates, and system changes.
28. **Website Settings (`/admin/settings`)** — Global company branding, SMTP relay settings, and analytics IDs.
29. **Three.js Settings (`/admin/threejs`)** — Control particle density, interactive hero canvas toggles, animation speed, and reduced-motion fallbacks.
30. **Security Settings (`/admin/security`)** — Enable/disable TOTP 2FA with authenticator QR code, inspect/revoke active sessions, and configure Cloudflare Turnstile bot protection & session timeouts.
31. **Logout** — Terminates the MongoDB session record and clears the HTTP-only cookie.
