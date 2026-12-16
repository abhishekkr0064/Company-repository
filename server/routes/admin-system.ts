import { Router, type Response } from 'express';
import { RoleModel, UserModel } from '../models/Auth';
import {
  AnalyticsEventModel,
  AuditLogModel,
  EmailTemplateModel,
  SeoMetaModel,
  SiteSettingsModel,
} from '../models/System';
import { hashPassword, sanitizeText } from '../lib/security';
import {
  type AuthedRequest,
  logAudit,
  requireAdminAuth,
  requirePermission,
} from '../middleware/auth';

const router = Router();
router.use(requireAdminAuth);

// ================= SEO MANAGEMENT =================
router.get('/seo', requirePermission('seo', 'read'), async (_req, res: Response) => {
  res.json({ items: await SeoMetaModel.find().sort({ path: 1 }).lean() });
});

router.post('/seo', requirePermission('seo', 'write'), async (req: AuthedRequest, res: Response) => {
  const path = String(req.body?.path || '/').trim();
  const doc = await SeoMetaModel.findOneAndUpdate(
    { path },
    { $set: { ...req.body, path } },
    { returnDocument: 'after', upsert: true }
  );
  await logAudit({ req, action: 'UPSERT_SEO', module: 'seo', targetId: path });
  res.json(doc);
});

router.delete('/seo/:id', requirePermission('seo', 'write'), async (req: AuthedRequest, res: Response) => {
  await SeoMetaModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

// ================= ANALYTICS =================
router.get('/analytics', requirePermission('analytics', 'read'), async (_req, res: Response) => {
  const [events, settings] = await Promise.all([
    AnalyticsEventModel.find().sort({ createdAt: -1 }).limit(500).lean(),
    SiteSettingsModel.findOne({ key: 'default' }).select('analytics').lean(),
  ]);

  const pathCounts = new Map<string, number>();
  const productClicks = new Map<string, number>();
  for (const ev of events) {
    if (ev.eventType === 'page_view') {
      pathCounts.set(ev.path || '/', (pathCounts.get(ev.path || '/') || 0) + 1);
    }
    if (ev.productSlug) {
      productClicks.set(ev.productSlug, (productClicks.get(ev.productSlug) || 0) + 1);
    }
  }

  res.json({
    config: settings?.analytics || {},
    totalEvents: events.length,
    topPages: Array.from(pathCounts.entries())
      .map(([path, views]) => ({ path, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10),
    productInterest: Array.from(productClicks.entries()).map(([product, count]) => ({
      product,
      count,
    })),
  });
});

// ================= EMAIL TEMPLATES =================
router.get('/email-templates', requirePermission('settings', 'read'), async (_req, res: Response) => {
  res.json({ items: await EmailTemplateModel.find().sort({ key: 1 }).lean() });
});

router.post('/email-templates', requirePermission('settings', 'write'), async (req: AuthedRequest, res: Response) => {
  const key = String(req.body?.key || '').trim();
  const doc = await EmailTemplateModel.findOneAndUpdate(
    { key },
    { $set: req.body },
    { returnDocument: 'after', upsert: true }
  );
  await logAudit({ req, action: 'SAVE_EMAIL_TEMPLATE', module: 'email_templates', targetId: key });
  res.json(doc);
});

// ================= USERS & ROLES (SUPER ADMIN / RBAC) =================
router.get('/roles', requirePermission('users', 'read'), async (_req, res: Response) => {
  res.json({ items: await RoleModel.find().sort({ name: 1 }).lean() });
});

router.put('/roles/:id', requirePermission('users', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const role = await RoleModel.findByIdAndUpdate(
    id,
    {
      $set: {
        description: sanitizeText(req.body?.description || '', 300),
        permissions: Array.isArray(req.body?.permissions) ? req.body.permissions : [],
      },
    },
    { returnDocument: 'after' }
  );
  await logAudit({ req, action: 'UPDATE_ROLE', module: 'roles', targetId: id });
  res.json(role);
});

router.get('/users', requirePermission('users', 'read'), async (_req, res: Response) => {
  const users = await UserModel.find()
    .select('-passwordHash -twoFactorSecret')
    .sort({ createdAt: -1 })
    .lean();
  res.json({ items: users });
});

router.post('/users', requirePermission('users', 'write'), async (req: AuthedRequest, res: Response) => {
  const { name, email, password, roleSlug } = req.body || {};
  if (!name || !email || !password || String(password).length < 10) {
    res.status(400).json({ message: 'Name, valid email, and password (min 10 chars) are required.' });
    return;
  }
  const role = await RoleModel.findOne({ slug: roleSlug || 'editor' });
  if (!role) {
    res.status(400).json({ message: 'Invalid role selected.' });
    return;
  }
  const passwordHash = await hashPassword(String(password));
  const user = await UserModel.create({
    name: sanitizeText(name, 80),
    email: String(email).trim().toLowerCase(),
    passwordHash,
    roleId: role._id,
    roleSlug: role.slug,
    isActive: true,
  });
  await logAudit({ req, action: 'CREATE_USER', module: 'users', targetId: String(user._id), details: { role: role.slug } });
  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    roleSlug: user.roleSlug,
    isActive: user.isActive,
  });
});

router.put('/users/:id', requirePermission('users', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const target = await UserModel.findById(id);
  if (!target) {
    res.status(404).json({ message: 'User not found.' });
    return;
  }

  const updateFields: Record<string, unknown> = {};
  if (req.body?.name) updateFields.name = sanitizeText(req.body.name, 80);
  if (typeof req.body?.isActive === 'boolean') {
    if (String(target._id) === req.admin!.userId && !req.body.isActive) {
      res.status(400).json({ message: 'You cannot deactivate your own active session account.' });
      return;
    }
    updateFields.isActive = req.body.isActive;
  }
  if (req.body?.roleSlug) {
    const role = await RoleModel.findOne({ slug: req.body.roleSlug });
    if (role) {
      updateFields.roleId = role._id;
      updateFields.roleSlug = role.slug;
    }
  }
  if (req.body?.password && String(req.body.password).length >= 10) {
    updateFields.passwordHash = await hashPassword(String(req.body.password));
  }

  const updated = await UserModel.findByIdAndUpdate(id, { $set: updateFields }, { returnDocument: 'after' })
    .select('-passwordHash -twoFactorSecret')
    .lean();
  await logAudit({ req, action: 'UPDATE_USER', module: 'users', targetId: id });
  res.json(updated);
});

// ================= ACTIVITY LOGS =================
router.get('/audit-logs', requirePermission('dashboard', 'read'), async (_req, res: Response) => {
  const items = await AuditLogModel.find().sort({ createdAt: -1 }).limit(200).lean();
  res.json({ items });
});

// ================= WEBSITE, THREE.JS & SECURITY SETTINGS =================
router.get('/settings', requirePermission('settings', 'read'), async (_req, res: Response) => {
  const settings = await SiteSettingsModel.findOne({ key: 'default' }).lean();
  if (!settings) {
    res.json({});
    return;
  }
  res.json({
    ...settings,
    smtp: {
      ...settings.smtp,
      pass: settings.smtp?.pass ? '••••••••' : '',
    },
    turnstile: {
      ...settings.turnstile,
      secretKey: settings.turnstile?.secretKey ? '••••••••' : '',
    },
  });
});

router.put('/settings', requirePermission('settings', 'write'), async (req: AuthedRequest, res: Response) => {
  const existing = await SiteSettingsModel.findOne({ key: 'default' }).lean();
  const payload = { ...(req.body || {}) };

  if (payload.smtp && payload.smtp.pass === '••••••••') {
    payload.smtp.pass = existing?.smtp?.pass || '';
  }
  if (payload.turnstile && payload.turnstile.secretKey === '••••••••') {
    payload.turnstile.secretKey = existing?.turnstile?.secretKey || '';
  }

  const updated = await SiteSettingsModel.findOneAndUpdate(
    { key: 'default' },
    { $set: payload },
    { returnDocument: 'after', upsert: true }
  ).lean();

  await logAudit({ req, action: 'UPDATE_SETTINGS', module: 'settings', targetId: 'default' });
  res.json({
    ...updated,
    smtp: { ...updated?.smtp, pass: updated?.smtp?.pass ? '••••••••' : '' },
    turnstile: { ...updated?.turnstile, secretKey: updated?.turnstile?.secretKey ? '••••••••' : '' },
  });
});

export default router;
