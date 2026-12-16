# AVERIQO TECHNOLOGIES — Production Deployment Guide

This guide explains how to deploy the full-stack AVERIQO TECHNOLOGIES platform (MongoDB 7, Express 5 API backend, Next.js 15 frontend, and Nginx reverse proxy) using Docker Compose or Node.js servers.

---

## 1. Environment Variables

Configure these variables in your deployment environment (see `/.env.example`):

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | **Yes (Prod)** | MongoDB connection string, e.g., `mongodb://mongodb:27017/averiqo` or MongoDB Atlas SRV URI. |
| `SESSION_SECRET` | **Yes (Prod)** | Random 32+ byte secret used for HMAC-SHA256 session and password-reset token hashing. |
| `APP_URL` | **Yes (Prod)** | Public origin URL (e.g. `https://averiqo.com`) used for password reset links and SEO canonicals. |
| `NEXT_PUBLIC_API_BASE_URL` | Optional | Leave empty or `/api` for same-origin routing via Nginx/Next.js. |
| `ALLOWED_ORIGINS` | Optional | Comma-separated CORS origins if frontend and backend sit on distinct origins. |
| `BACKEND_PORT` | Optional | Port for standalone Express server (`4000` default in Docker). |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Optional | SMTP credentials for automated demo/contact/application emails and password resets (can also be configured in `/admin/settings`). |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional | Cloudflare Turnstile keys for anti-bot verification on public forms. |
| `STORAGE_DRIVER` | Optional | `local` (default, persisted in `/app/storage`), `s3`, or `cloudinary`. |

Generate a strong session secret before starting production containers:
```bash
export SESSION_SECRET=$(openssl rand -hex 32)
```

---

## 2. Docker Compose Deployment (Recommended)

The repository includes `Dockerfile.frontend`, `Dockerfile.backend`, `docker-compose.yml`, and `nginx/nginx.conf`.

1. **Build and launch all services:**
   ```bash
   docker compose up -d --build
   ```
2. **Verify container health:**
   ```bash
   docker compose ps
   curl -f http://localhost/api/health
   ```
3. **Architecture Routing (`/nginx/nginx.conf`):**
   - `/api/*` -> Proxied directly to the standalone Express 5 container (`backend:4000`) with `X-Forwarded-Proto` and `X-Forwarded-For` headers preserved.
   - `/*` -> Proxied to the Next.js 15 standalone container (`frontend:3000`).
4. **Persistent Volumes:**
   - `mongo_data` -> `/data/db` (MongoDB collections)
   - `averiqo_storage` -> `/app/storage` (Uploaded public media & private candidate resumes)

---

## 3. Standalone / Single-Container Node.js Deployment

Because `/app/api/[[...slug]]/route.ts` embeds the Express 5 application via a Next.js catch-all route handler, you can also deploy the entire application as a single Next.js server:

```bash
npm ci
npm run build
NODE_ENV=production PORT=3000 npm start
```

Or run the Express backend separately alongside Next.js:
```bash
node --experimental-strip-types server/index.ts
```

---

## 4. Database Backups & Restores

Run periodic `mongodump` snapshots against `MONGODB_URI`:

```bash
# Backup
docker compose exec mongodb mongodump --db averiqo --archive=/tmp/averiqo-backup.gz --gzip
docker compose cp mongodb:/tmp/averiqo-backup.gz ./averiqo-backup-$(date +%F).gz

# Restore
docker compose cp ./averiqo-backup.gz mongodb:/tmp/restore.gz
docker compose exec mongodb mongorestore --archive=/tmp/restore.gz --gzip --drop
```

---

## 5. Initial Post-Deploy Checklist

1. Open `https://your-domain.com/admin/login` and complete the **one-time Super Admin setup** immediately so no unauthorized visitor can claim the first account.
2. Enable **Two-Factor Authentication (2FA)** inside **Admin -> Security Settings (`/admin/security`)**.
3. Configure SMTP settings in **Admin -> Website Settings (`/admin/settings`)** and verify email templates in **Admin -> Email Templates (`/admin/email-templates`)**.
4. Configure GA4 / GTM / Google Search Console verification tokens in **Website Settings** or **SEO Management (`/admin/seo`)**.
