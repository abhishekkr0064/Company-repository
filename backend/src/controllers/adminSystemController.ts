import type { Response } from 'express';
import { RoleModel, UserModel } from '../models/Auth';
import { SeoMetaModel } from '../models/System';
import { analyticsService } from '../services/analyticsService';
import { systemService } from '../services/systemService';
import { createAdminUserSchema } from '../validations/admin';
import { sanitizeText } from '../utils/security';
import { logAudit } from '../middleware/auth';
import type { AuthedRequest } from '../types';

export const adminSystemController = {
  async listSeo(_req: AuthedRequest, res: Response) {
    res.json({ items: await systemService.listSeoMetaAdmin() });
  },

  async upsertSeo(req: AuthedRequest, res: Response) {
    const doc = await systemService.upsertSeoMetaAdmin(req.body || {});
    await logAudit({ req, action: 'UPSERT_SEO', module: 'seo', targetId: doc.path });
    res.json(doc);
  },

  async deleteSeo(req: AuthedRequest, res: Response) {
    await SeoMetaModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async getAnalytics(_req: AuthedRequest, res: Response) {
    res.json(await analyticsService.getAnalyticsOverview());
  },

  async listEmailTemplates(_req: AuthedRequest, res: Response) {
    res.json({ items: await systemService.listEmailTemplatesAdmin() });
  },

  async upsertEmailTemplate(req: AuthedRequest, res: Response) {
    const doc = await systemService.upsertEmailTemplateAdmin(req.body || {});
    await logAudit({ req, action: 'SAVE_EMAIL_TEMPLATE', module: 'email_templates', targetId: doc.key });
    res.json(doc);
  },

  async listRoles(_req: AuthedRequest, res: Response) {
    res.json({ items: await RoleModel.find().sort({ name: 1 }).lean() });
  },

  async updateRole(req: AuthedRequest, res: Response) {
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
  },

  async listUsers(_req: AuthedRequest, res: Response) {
    const users = await UserModel.find()
      .select('-passwordHash -twoFactorSecret')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ items: users });
  },

  async createUser(req: AuthedRequest, res: Response) {
    const parsed = createAdminUserSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Name, valid email, and password (min 10 chars) are required.' });
      return;
    }
    const created = await systemService.createUserAdmin(parsed.data);
    await logAudit({
      req,
      action: 'CREATE_USER',
      module: 'users',
      targetId: String(created._id),
      details: { role: created.roleSlug },
    });
    res.status(201).json(created);
  },

  async updateUser(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const updated = await systemService.updateUserAdmin(id, req.admin!.userId, req.body || {});
    await logAudit({ req, action: 'UPDATE_USER', module: 'users', targetId: id });
    res.json(updated);
  },

  async listAuditLogs(_req: AuthedRequest, res: Response) {
    res.json({ items: await systemService.listAuditLogsAdmin() });
  },

  async getSettings(_req: AuthedRequest, res: Response) {
    res.json(await systemService.getSettingsAdmin());
  },

  async updateSettings(req: AuthedRequest, res: Response) {
    const updated = await systemService.updateSettingsAdmin(req.body || {});
    await logAudit({ req, action: 'UPDATE_SETTINGS', module: 'settings', targetId: 'default' });
    res.json(updated);
  },
};
