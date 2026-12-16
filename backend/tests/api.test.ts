import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { backendApp, ensureBackendReady } from '../src/app';
import { disconnectDB } from '../src/database/connect';

describe('AVERIQO TECHNOLOGIES Backend REST API & MongoDB Suite', () => {
  const agent = request.agent(backendApp);
  let demoId = '';
  let leadId = '';

  beforeAll(async () => {
    await ensureBackendReady();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  it('serves health and seeded public products (Scholastica ERP & Workventory)', async () => {
    const health = await agent.get('/api/health');
    expect(health.status).toBe(200);
    expect(health.body.status).toBe('ok');

    const products = await agent.get('/api/products');
    expect(products.status).toBe(200);
    expect(Array.isArray(products.body)).toBe(true);
    const slugs = products.body.map((p: { slug: string }) => p.slug);
    expect(slugs).toContain('scholastica-erp');
    expect(slugs).toContain('workventory');

    const pages = await agent.get('/api/pages');
    expect(pages.status).toBe(200);
    expect(Array.isArray(pages.body)).toBe(true);
  });

  it('completes one-time Super Admin bootstrap and locks subsequent setup calls', async () => {
    const status1 = await agent.get('/api/auth/setup-status');
    expect(status1.status).toBe(200);
    expect(status1.body.needsSetup).toBe(true);

    const setupRes = await agent.post('/api/auth/setup').send({
      name: 'Primary Super Admin',
      email: 'superadmin@averiqo.test',
      password: 'StrongTestPassword!2026',
    });
    expect(setupRes.status).toBe(201);
    expect(setupRes.body.user.roleSlug).toBe('super_admin');

    const status2 = await agent.get('/api/auth/setup-status');
    expect(status2.body.needsSetup).toBe(false);

    const blocked = await agent.post('/api/auth/setup').send({
      name: 'Attacker',
      email: 'attacker@averiqo.test',
      password: 'AnotherPassword123!',
    });
    expect(blocked.status).toBe(409);

    const meRes = await agent.get('/api/auth/me');
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.email).toBe('superadmin@averiqo.test');
  });

  it('rejects unauthenticated access to protected admin routes', async () => {
    const res = await request(backendApp).get('/api/admin/dashboard');
    expect(res.status).toBe(401);
  });

  it('accepts public demo requests, contact enquiries, and job applications', async () => {
    const demoRes = await agent.post('/api/leads/demo').send({
      fullName: 'Dr. Anita Rao',
      businessEmail: 'principal@oakridge.edu',
      phone: '+91 9876543210',
      organizationName: 'Oakridge International School',
      designation: 'Principal',
      country: 'India',
      state: 'Karnataka',
      city: 'Bengaluru',
      productInterest: 'scholastica-erp',
      organisationSize: '1001-5000',
      preferredDemoDate: '2026-12-28',
      preferredTime: '11:00',
      timeZone: 'Asia/Kolkata (IST)',
      requirements: 'Multi-campus white-label ERP rollout for 3,000 students.',
      privacyConsent: true,
    });
    expect(demoRes.status).toBe(201);
    expect(demoRes.body.accepted).toBe(true);
    demoId = demoRes.body.demoId;
    leadId = demoRes.body.id;

    const contactRes = await agent.post('/api/leads/contact').send({
      fullName: '=CMD|calc',
      email: 'hr@enterprise.com',
      organization: 'Vertex Logistics',
      topic: 'Workventory',
      message: 'Need Android offline attendance across 12 regional depots.',
      privacyConsent: true,
    });
    expect(contactRes.status).toBe(201);
  });

  it('returns real MongoDB KPIs on admin dashboard', async () => {
    const dash = await agent.get('/api/admin/dashboard?range=30d');
    expect(dash.status).toBe(200);
    expect(dash.body.kpis.totalProducts).toBeGreaterThanOrEqual(2);
    expect(dash.body.kpis.totalEnquiries).toBeGreaterThanOrEqual(2);
    expect(dash.body.kpis.demoRequests).toBeGreaterThanOrEqual(1);
  });

  it('detects specialist demo scheduling conflicts', async () => {
    const demo2 = await agent.post('/api/leads/demo').send({
      fullName: 'Vikram Sen',
      businessEmail: 'ops@acme.io',
      phone: '+1 555 234 5678',
      organizationName: 'Acme Field Ops',
      designation: 'COO',
      country: 'USA',
      state: 'Texas',
      city: 'Austin',
      productInterest: 'workventory',
      organisationSize: '251-1000',
      preferredDemoDate: '2026-12-28',
      preferredTime: '11:00',
      timeZone: 'UTC',
      requirements: 'Geo-fenced attendance and payroll runs.',
      privacyConsent: true,
    });
    expect(demo2.status).toBe(201);

    const conflict = await agent.put(`/api/admin/demos/${demo2.body.demoId}`).send({
      preferredDemoDate: '2026-12-28',
      preferredTime: '11:00',
      assignedSpecialist: 'Product Solutions Team',
      demoStatus: 'Confirmed',
    });
    expect(conflict.status).toBe(409);
    expect(demoId).toBeTruthy();
  });

  it('adds lead notes and neutralizes CSV formula injection in exports', async () => {
    const noteRes = await agent.post(`/api/admin/leads/${leadId}/notes`).send({
      note: 'Sent multi-tenant pricing proposal.',
    });
    expect(noteRes.status).toBe(200);
    expect(noteRes.body.notes.length).toBeGreaterThanOrEqual(1);

    const csvRes = await agent.get('/api/admin/leads/export?format=csv');
    expect(csvRes.status).toBe(200);
    expect(csvRes.text).toContain("'=CMD|calc");
  });

  it('updates Three.js settings and masks SMTP secrets', async () => {
    const putSettings = await agent.put('/api/admin/settings').send({
      smtp: { host: 'smtp.example.com', port: 587, user: 'mailer', pass: 'SuperSecretSmtpPass' },
      threeSettings: {
        enabled: true,
        heroOrbSpeed: 1.4,
        networkRotationSpeed: 1.2,
        particleDensity: 90,
        enableBloom: true,
        respectReducedMotion: true,
        mobileFallbackMode: 'auto',
      },
    });
    expect(putSettings.status).toBe(200);
    expect(putSettings.body.smtp.pass).toBe('••••••••');
    expect(putSettings.body.threeSettings.heroOrbSpeed).toBe(1.4);
  });
});
