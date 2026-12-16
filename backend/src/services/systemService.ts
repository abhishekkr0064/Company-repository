import { RoleModel, UserModel } from '../models/Auth';
import {
  AuditLogModel,
  EmailTemplateModel,
  SeoMetaModel,
  SiteSettingsModel,
} from '../models/System';
import { AppError } from '../middleware/errorHandler';
import { hashPassword, sanitizeText } from '../utils/security';

export const systemService = {
  async getSettingsAdmin() {
    const settings = await SiteSettingsModel.findOne({ key: 'default' }).lean();
    if (!settings) return {};
    return {
      ...settings,
      smtp: {
        ...settings.smtp,
        pass: settings.smtp?.pass ? '••••••••' : '',
      },
      turnstile: {
        ...settings.turnstile,
        secretKey: settings.turnstile?.secretKey ? '••••••••' : '',
      },
    };
  },

  async updateSettingsAdmin(payloadInput: Record<string, unknown>) {
    const existing = await SiteSettingsModel.findOne({ key: 'default' }).lean();
    const payload = { ...payloadInput };

    const smtp = payload.smtp as Record<string, unknown> | undefined;
    if (smtp && smtp.pass === '••••••••') {
      smtp.pass = existing?.smtp?.pass || '';
    }
    const turnstile = payload.turnstile as Record<string, unknown> | undefined;
    if (turnstile && turnstile.secretKey === '••••••••') {
      turnstile.secretKey = existing?.turnstile?.secretKey || '';
    }

    const updated = await SiteSettingsModel.findOneAndUpdate(
      { key: 'default' },
      { $set: payload },
      { returnDocument: 'after', upsert: true }
    ).lean();

    return {
      ...updated,
      smtp: { ...updated?.smtp, pass: updated?.smtp?.pass ? '••••••••' : '' },
      turnstile: { ...updated?.turnstile, secretKey: updated?.turnstile?.secretKey ? '••••••••' : '' },
    };
  },

  async createUserAdmin(input: { name: string; email: string; password: string; roleSlug?: string }) {
    const role = await RoleModel.findOne({ slug: input.roleSlug || 'editor' });
    if (!role) {
      throw new AppError('Invalid role selected.', 400);
    }
    const passwordHash = await hashPassword(input.password);
    const user = await UserModel.create({
      name: sanitizeText(input.name, 80),
      email: input.email.trim().toLowerCase(),
      passwordHash,
      roleId: role._id,
      roleSlug: role.slug,
      isActive: true,
    });
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      roleSlug: user.roleSlug,
      isActive: user.isActive,
    };
  },

  async updateUserAdmin(id: string, activeUserId: string, body: Record<string, unknown>) {
    const target = await UserModel.findById(id);
    if (!target) {
      throw new AppError('User not found.', 404);
    }

    const updateFields: Record<string, unknown> = {};
    if (body.name) updateFields.name = sanitizeText(body.name, 80);
    if (typeof body.isActive === 'boolean') {
      if (String(target._id) === activeUserId && !body.isActive) {
        throw new AppError('You cannot deactivate your own active session account.', 400);
      }
      updateFields.isActive = body.isActive;
    }
    if (body.roleSlug) {
      const role = await RoleModel.findOne({ slug: body.roleSlug });
      if (role) {
        updateFields.roleId = role._id;
        updateFields.roleSlug = role.slug;
      }
    }
    if (body.password && String(body.password).length >= 10) {
      updateFields.passwordHash = await hashPassword(String(body.password));
    }

    return UserModel.findByIdAndUpdate(id, { $set: updateFields }, { returnDocument: 'after' })
      .select('-passwordHash -twoFactorSecret')
      .lean();
  },

  listSeoMetaAdmin() {
    return SeoMetaModel.find().sort({ path: 1 }).lean();
  },

  upsertSeoMetaAdmin(body: Record<string, unknown>) {
    const path = String(body.path || '/').trim();
    return SeoMetaModel.findOneAndUpdate(
      { path },
      { $set: { ...body, path } },
      { returnDocument: 'after', upsert: true }
    );
  },

  listEmailTemplatesAdmin() {
    return EmailTemplateModel.find().sort({ key: 1 }).lean();
  },

  upsertEmailTemplateAdmin(body: Record<string, unknown>) {
    const key = String(body.key || '').trim();
    return EmailTemplateModel.findOneAndUpdate(
      { key },
      { $set: body },
      { returnDocument: 'after', upsert: true }
    );
  },

  listAuditLogsAdmin() {
    return AuditLogModel.find().sort({ createdAt: -1 }).limit(200).lean();
  },
};
