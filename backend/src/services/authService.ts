import { PasswordResetModel, RoleModel, SessionModel, UserModel } from '../models/Auth';
import { SiteSettingsModel } from '../models/System';
import { sendTemplatedEmail } from '../utils/email';
import {
  generateOpaqueToken,
  generateTotpQrDataUrl,
  generateTotpSetup,
  hashPassword,
  hashToken,
  verifyPassword,
  verifyTotpCode,
} from '../utils/security';
import { AppError } from '../middleware/errorHandler';
import { logAudit } from '../middleware/auth';

export const authService = {
  async getSetupStatus() {
    const userCount = await UserModel.countDocuments();
    return { needsSetup: userCount === 0 };
  },

  async setupSuperAdmin(input: {
    name: string;
    email: string;
    password: string;
    ipAddress?: string;
    userAgent?: string;
  }) {
    const existingUsers = await UserModel.countDocuments();
    if (existingUsers > 0) {
      throw new AppError('Initial administrator has already been configured.', 409);
    }

    const superRole = await RoleModel.findOne({ slug: 'super_admin' });
    if (!superRole) {
      throw new AppError('System roles not initialized.', 500);
    }

    const passwordHash = await hashPassword(input.password);
    const user = await UserModel.create({
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash,
      roleId: superRole._id,
      roleSlug: superRole.slug,
      isActive: true,
      lastLoginAt: new Date(),
    });

    const rawToken = generateOpaqueToken();
    const maxAgeMs = 24 * 60 * 60 * 1000;
    await SessionModel.create({
      userId: user._id,
      tokenHash: hashToken(rawToken),
      ipAddress: input.ipAddress || '',
      userAgent: input.userAgent || '',
      expiresAt: new Date(Date.now() + maxAgeMs),
    });

    await logAudit({
      action: 'BOOTSTRAP_SUPER_ADMIN',
      module: 'auth',
      targetId: String(user._id),
      details: { email: user.email },
    });

    return {
      rawToken,
      maxAgeMs,
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        roleSlug: superRole.slug,
        roleName: superRole.name,
        permissions: superRole.permissions,
        twoFactorEnabled: false,
      },
    };
  },

  async login(input: {
    email: string;
    password: string;
    totpCode?: string;
    ipAddress?: string;
    userAgent?: string;
  }) {
    const email = input.email.toLowerCase();
    const user = await UserModel.findOne({ email });
    if (!user || !user.isActive) {
      throw new AppError('Invalid email or password.', 401);
    }

    const valid = await verifyPassword(user.passwordHash, input.password);
    if (!valid) {
      throw new AppError('Invalid email or password.', 401);
    }

    if (user.twoFactorEnabled) {
      if (!input.totpCode) {
        return { requires2FA: true as const };
      }
      if (!verifyTotpCode(user.twoFactorSecret, input.totpCode)) {
        throw new AppError('Invalid 2FA verification code.', 401);
      }
    }

    const [role, settings] = await Promise.all([
      RoleModel.findById(user.roleId).lean(),
      SiteSettingsModel.findOne({ key: 'default' }).lean(),
    ]);

    const timeoutHours = Number(settings?.security?.sessionTimeoutHours || 24);
    const maxAgeMs = timeoutHours * 60 * 60 * 1000;
    const rawToken = generateOpaqueToken();

    await SessionModel.create({
      userId: user._id,
      tokenHash: hashToken(rawToken),
      ipAddress: input.ipAddress || '',
      userAgent: input.userAgent || '',
      expiresAt: new Date(Date.now() + maxAgeMs),
    });

    user.lastLoginAt = new Date();
    await user.save();

    await logAudit({
      action: 'LOGIN',
      module: 'auth',
      targetId: String(user._id),
      details: { email: user.email },
    });

    return {
      requires2FA: false as const,
      rawToken,
      maxAgeMs,
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        roleSlug: user.roleSlug,
        roleName: role?.name || user.roleSlug,
        permissions: role?.permissions || [],
        twoFactorEnabled: Boolean(user.twoFactorEnabled),
      },
    };
  },

  async logout(rawToken?: string) {
    if (rawToken) {
      await SessionModel.deleteOne({ tokenHash: hashToken(rawToken) });
    }
  },

  async getMe(userId: string) {
    const user = await UserModel.findById(userId).select('-passwordHash -twoFactorSecret').lean();
    if (!user) {
      throw new AppError('Account not found.', 401);
    }
    return user;
  },

  async forgotPassword(email: string, baseUrl: string) {
    const user = await UserModel.findOne({ email: email.toLowerCase(), isActive: true });
    if (user) {
      const rawToken = generateOpaqueToken(24);
      await PasswordResetModel.create({
        userId: user._id,
        tokenHash: hashToken(rawToken),
        expiresAt: new Date(Date.now() + 30 * 60 * 1000),
      });

      const resetUrl = `${baseUrl}/admin/login?resetToken=${encodeURIComponent(rawToken)}`;
      await sendTemplatedEmail({
        to: user.email,
        templateKey: 'password_reset',
        variables: { resetUrl },
      });
    }
  },

  async resetPassword(token: string, password: string) {
    const resetDoc = await PasswordResetModel.findOne({
      tokenHash: hashToken(token),
      usedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!resetDoc) {
      throw new AppError('Reset token is invalid or expired.', 400);
    }

    const passwordHash = await hashPassword(password);
    await UserModel.updateOne({ _id: resetDoc.userId }, { $set: { passwordHash } });
    resetDoc.usedAt = new Date();
    await resetDoc.save();
    await SessionModel.deleteMany({ userId: resetDoc.userId });
  },

  async setup2FA(userId: string, email: string) {
    const { secret, uri } = generateTotpSetup(email);
    await UserModel.updateOne({ _id: userId }, { $set: { twoFactorSecret: secret } });
    const qrDataUrl = await generateTotpQrDataUrl(uri);
    return { secret, uri, qrDataUrl };
  },

  async enable2FA(userId: string, code: string) {
    const user = await UserModel.findById(userId);
    if (!user || !user.twoFactorSecret) {
      throw new AppError('Initialize 2FA setup first.', 400);
    }
    if (!verifyTotpCode(user.twoFactorSecret, code)) {
      throw new AppError('Invalid verification code.', 400);
    }
    user.twoFactorEnabled = true;
    await user.save();
  },

  async disable2FA(userId: string) {
    await UserModel.updateOne(
      { _id: userId },
      { $set: { twoFactorEnabled: false, twoFactorSecret: '' } }
    );
  },

  async listSessions(userId: string, currentSessionId: string) {
    const sessions = await SessionModel.find({
      userId,
      expiresAt: { $gt: new Date() },
    })
      .sort({ createdAt: -1 })
      .select('-tokenHash')
      .lean();

    return sessions.map((s) => ({
      ...s,
      isCurrent: String(s._id) === currentSessionId,
    }));
  },

  async revokeSession(sessionId: string, userId: string) {
    await SessionModel.deleteOne({ _id: sessionId, userId });
  },
};
