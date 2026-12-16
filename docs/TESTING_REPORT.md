# AVERIQO TECHNOLOGIES — Testing Report

## Automated Test Suite (`tests/api.test.ts`)
Executed with **Vitest + Supertest + `mongodb-memory-server`**:

1. **Health & Seed Verification**: Confirms `GET /api/health` connects to MongoDB and `GET /api/public/bootstrap` returns seeded products, menus, Three.js config, and brand settings.
2. **One-Time Super Admin Bootstrap**: Verifies `/api/auth/setup` creates the initial `SUPER_ADMIN` session and permanently locks with `403` on subsequent setup attempts.
3. **Authentication & Brute-Force Rejection**: Verifies invalid passwords return `401` and valid credentials issue HTTP-only session cookies.
4. **RBAC Permission Matrix Enforcement**: Confirms `VIEWER` accounts cannot mutate protected admin resources (`403 Forbidden`).
5. **Dynamic Products & Lead CSV Formula-Injection Protection**: Confirms new products are dynamically created and Excel/CSV exports neutralize formula prefixes (`=`, `+`, `-`, `@`).
6. **Demo Specialist Double-Booking Protection**: Confirms confirming two demos for the same specialist, date, and slot returns `409 Conflict`.
7. **Media Asset Referential Integrity**: Confirms deleting a media asset referenced by a published product returns `409 Conflict`.
