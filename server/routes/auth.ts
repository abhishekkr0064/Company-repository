import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import { PasswordResetModel, RoleModel, SessionModel, UserModel } from '../models/Auth';
import { SiteSettingsModel } from '../models/System';
import {
  generateOpaqueToken,
  generateTotpQrDataUrl,
  generateTotpSetup,
  hashPassword,
  hashToken,
  verifyPassword,
  verifyTotpCode,
} from '../lib/security';
import { sendTemplatedEmail } from '../lib/email';
import {
  type AuthedRequest,
  SESSION_COOKIE_NAME,
  buildCookieOptions,
  logAudit,
  requireAdminAuth,
} from '../middleware/auth';

const router = Router();

const setupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  password: z.string().min(10, 'Password must be at least 10 characters.'),
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  totpCode: z.string().trim().optional(),
});

router.get('/setup-status', async (_req: Request, res: Response) => {
  const userCount = await UserModel.countDocuments();
  res.json({ needsSetup: userCount === 0 });
});

router.post('/setup', async (req: Request, res: Response) => {
  const parsed = setupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid setup input.' });
    return;
  }

  const existingUsers = await UserModel.countDocuments();
  if (existingUsers > 0) {
    res.status(409).json({ message: 'Initial administrator has already been configured.' });
    return;
  }

  const superRole = await RoleModel.findOne({ slug: 'super_admin' });
  if (!superRole) {
    res.status(500).json({ message: 'System roles not initialized.' });
    return;
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await UserModel.create({
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    passwordHash,
    roleId: superRole._id,
    roleSlug: superRole.slug,
    isActive: true,
    lastLoginAt: new Date(),
  });

  const rawToken = generateOpaqueToken();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  await SessionModel.create({
    userId: user._id,
    tokenHash: hashToken(rawToken),
    ipAddress: req.ip || '',
    userAgent: String(req.headers['user-agent'] || ''),
    expiresAt,
  });

  res.cookie(SESSION_COOKIE_NAME, rawToken, buildCookieOptions(req, 24 * 60 * 60 * 1000));
  await logAudit({
    action: 'BOOTSTRAP_SUPER_ADMIN',
    module: 'auth',
    targetId: String(user._id),
    details: { email: user.email },
  });

  res.status(201).json({
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      roleSlug: superRole.slug,
      roleName: superRole.name,
      permissions: superRole.permissions,
      twoFactorEnabled: false,
    },
  });
});

router.post('/login', async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: 'Please provide a valid email and password.' });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  const user = await UserModel.findOne({ email });
  if (!user || !user.isActive) {
    res.status(401).json({ message: 'Invalid email or password.' });
    return;
  }

  const valid = await verifyPassword(user.passwordHash, parsed.data.password);
  if (!valid) {
    res.status(401).json({ message: 'Invalid email or password.' });
    return;
  }

  if (user.twoFactorEnabled) {
    if (!parsed.data.totpCode) {
      res.status(200).json({ requires2FA: true });
      return;
    }
    if (!verifyTotpCode(user.twoFactorSecret, parsed.data.totpCode)) {
      res.status(401).json({ message: 'Invalid 2FA verification code.' });
      return;
    }
  }

  const role = await RoleModel.findById(user.roleId).lean();
  const settings = await SiteSettingsModel.findOne({ key: 'default' }).lean();
  const timeoutHours = Number(settings?.security?.sessionTimeoutHours || 24);
  const maxAgeMs = timeoutHours * 60 * 60 * 1000;

  const rawToken = generateOpaqueToken();
  await SessionModel.create({
    userId: user._id,
    tokenHash: hashToken(rawToken),
    ipAddress: req.ip || '',
    userAgent: String(req.headers['user-agent'] || ''),
    expiresAt: new Date(Date.now() + maxAgeMs),
  });

  user.lastLoginAt = new Date();
  await user.save();

  res.cookie(SESSION_COOKIE_NAME, rawToken, buildCookieOptions(req, maxAgeMs));
  await logAudit({
    action: 'LOGIN',
    module: 'auth',
    targetId: String(user._id),
    details: { email: user.email },
  });

  res.json({
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      roleSlug: user.roleSlug,
      roleName: role?.name || user.roleSlug,
      permissions: role?.permissions || [],
      twoFactorEnabled: user.twoFactorEnabled,
    },
  });
});

router.post('/logout', async (req: AuthedRequest, res: Response) => {
  const rawToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (rawToken && typeof rawToken === 'string') {
    await SessionModel.deleteOne({ tokenHash: hashToken(rawToken) });
  }
  const clearOpts = buildCookieOptions(req, 0);
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: clearOpts.httpOnly,
    secure: clearOpts.secure,
    sameSite: clearOpts.sameSite,
    partitioned: clearOpts.partitioned,
    path: clearOpts.path,
  });
  res.json({ loggedOut: true });
});

router.get('/me', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
  const user = await UserModel.findById(req.admin!.userId).select('-passwordHash -twoFactorSecret').lean();
  if (!user) {
    res.status(401).json({ message: 'Account not found.' });
    return;
  }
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
});

router.post('/forgot-password', async (req: Request, res: Response) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  if (!email) {
    res.status(400).json({ message: 'Email is required.' });
    return;
  }

  const user = await UserModel.findOne({ email, isActive: true });
  if (user) {
    const rawToken = generateOpaqueToken(24);
    await PasswordResetModel.create({
      userId: user._id,
      tokenHash: hashToken(rawToken),
      expiresAt: new Date(Date.now() + 30 * 60 * 1000),
    });

    const baseUrl = process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`;
    const resetUrl = `${baseUrl}/admin/login?resetToken=${encodeURIComponent(rawToken)}`;
    await sendTemplatedEmail({
      to: user.email,
      templateKey: 'password_reset',
      variables: { resetUrl },
    });
  }

  res.json({
    message: 'If an active administrator account exists for that email, a password reset link has been sent.',
  });
});

router.post('/reset-password', async (req: Request, res: Response) => {
  const token = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!token || password.length < 10) {
    res.status(400).json({ message: 'Valid token and password (min 10 characters) required.' });
    return;
  }

  const resetDoc = await PasswordResetModel.findOne({
    tokenHash: hashToken(token),
    usedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (!resetDoc) {
    res.status(400).json({ message: 'Reset token is invalid or expired.' });
    return;
  }

  const passwordHash = await hashPassword(password);
  await UserModel.updateOne({ _id: resetDoc.userId }, { $set: { passwordHash } });
  resetDoc.usedAt = new Date();
  await resetDoc.save();
  await SessionModel.deleteMany({ userId: resetDoc.userId });

  res.json({ message: 'Password updated successfully. You may now sign in.' });
});

router.post('/2fa/setup', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
  const { secret, uri } = generateTotpSetup(req.admin!.email);
  await UserModel.updateOne({ _id: req.admin!.userId }, { $set: { twoFactorSecret: secret } });
  const qrDataUrl = await generateTotpQrDataUrl(uri);
  res.json({ secret, uri, qrDataUrl });
});

router.post('/2fa/enable', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
  const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  const user = await UserModel.findById(req.admin!.userId);
  if (!user || !user.twoFactorSecret) {
    res.status(400).json({ message: 'Initialize 2FA setup first.' });
    return;
  }
  if (!verifyTotpCode(user.twoFactorSecret, code)) {
    res.status(400).json({ message: 'Invalid verification code.' });
    return;
  }
  user.twoFactorEnabled = true;
  await user.save();
  await logAudit({ req, action: 'ENABLE_2FA', module: 'security', targetId: String(user._id) });
  res.json({ twoFactorEnabled: true });
});

router.post('/2fa/disable', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
  await UserModel.updateOne(
    { _id: req.admin!.userId },
    { $set: { twoFactorEnabled: false, twoFactorSecret: '' } }
  );
  await logAudit({ req, action: 'DISABLE_2FA', module: 'security', targetId: req.admin!.userId });
  res.json({ twoFactorEnabled: false });
});

router.get('/sessions', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
  const sessions = await SessionModel.find({
    userId: req.admin!.userId,
    expiresAt: { $gt: new Date() },
  })
    .sort({ createdAt: -1 })
    .select('-tokenHash')
    .lean();

  res.json({
    sessions: sessions.map((s) => ({
      ...s,
      isCurrent: String(s._id) === req.admin!.sessionId,
    })),
  });
});

router.delete('/sessions/:id', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  await SessionModel.deleteOne({ _id: id, userId: req.admin!.userId });
  res.json({ revoked: true });
});

export default router;
