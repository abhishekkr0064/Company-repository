import type { Request, Response } from 'express';
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  setupSchema,
} from '../validations/auth';
import { authService } from '../services/authService';
import {
  buildCookieOptions,
  logAudit,
  SESSION_COOKIE_NAME,
} from '../middleware/auth';
import type { AuthedRequest } from '../types';

export const authController = {
  async getSetupStatus(_req: Request, res: Response) {
    const result = await authService.getSetupStatus();
    res.json(result);
  },

  async setup(req: Request, res: Response) {
    const parsed = setupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid setup input.' });
      return;
    }

    const result = await authService.setupSuperAdmin({
      ...parsed.data,
      ipAddress: req.ip || '',
      userAgent: String(req.headers['user-agent'] || ''),
    });

    res.cookie(SESSION_COOKIE_NAME, result.rawToken, buildCookieOptions(req, result.maxAgeMs));
    res.status(201).json({ user: result.user });
  },

  async login(req: Request, res: Response) {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Please provide a valid email and password.' });
      return;
    }

    const result = await authService.login({
      ...parsed.data,
      ipAddress: req.ip || '',
      userAgent: String(req.headers['user-agent'] || ''),
    });

    if (result.requires2FA) {
      res.status(200).json({ requires2FA: true });
      return;
    }

    res.cookie(SESSION_COOKIE_NAME, result.rawToken, buildCookieOptions(req, result.maxAgeMs));
    res.json({ user: result.user });
  },

  async logout(req: AuthedRequest, res: Response) {
    const rawToken = req.cookies?.[SESSION_COOKIE_NAME];
    await authService.logout(typeof rawToken === 'string' ? rawToken : undefined);

    const clearOpts = buildCookieOptions(req, 0);
    res.clearCookie(SESSION_COOKIE_NAME, {
      httpOnly: clearOpts.httpOnly,
      secure: clearOpts.secure,
      sameSite: clearOpts.sameSite,
      partitioned: clearOpts.partitioned,
      path: clearOpts.path,
    });
    res.json({ loggedOut: true });
  },

  async me(req: AuthedRequest, res: Response) {
    const user = await authService.getMe(req.admin!.userId);
    res.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        roleSlug: req.admin!.roleSlug,
        roleName: req.admin!.roleName,
        permissions: req.admin!.permissions,
        twoFactorEnabled: Boolean(user.twoFactorEnabled),
      },
    });
  },

  async forgotPassword(req: Request, res: Response) {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Email is required.' });
      return;
    }
    const baseUrl = process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`;
    await authService.forgotPassword(parsed.data.email, baseUrl);
    res.json({
      message: 'If an active administrator account exists for that email, a password reset link has been sent.',
    });
  },

  async resetPassword(req: Request, res: Response) {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Valid token and password (min 10 characters) required.' });
      return;
    }
    await authService.resetPassword(parsed.data.token, parsed.data.password);
    res.json({ message: 'Password updated successfully. You may now sign in.' });
  },

  async setup2FA(req: AuthedRequest, res: Response) {
    const data = await authService.setup2FA(req.admin!.userId, req.admin!.email);
    res.json(data);
  },

  async enable2FA(req: AuthedRequest, res: Response) {
    const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
    await authService.enable2FA(req.admin!.userId, code);
    await logAudit({ req, action: 'ENABLE_2FA', module: 'security', targetId: req.admin!.userId });
    res.json({ twoFactorEnabled: true });
  },

  async disable2FA(req: AuthedRequest, res: Response) {
    await authService.disable2FA(req.admin!.userId);
    await logAudit({ req, action: 'DISABLE_2FA', module: 'security', targetId: req.admin!.userId });
    res.json({ twoFactorEnabled: false });
  },

  async listSessions(req: AuthedRequest, res: Response) {
    const sessions = await authService.listSessions(req.admin!.userId, req.admin!.sessionId);
    res.json({ sessions });
  },

  async revokeSession(req: AuthedRequest, res: Response) {
    await authService.revokeSession(String(req.params.id), req.admin!.userId);
    res.json({ revoked: true });
  },
};
