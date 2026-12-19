import type { NextFunction, Request, Response } from 'express';
import { RoleModel, SessionModel, UserModel } from '../models/Auth';
import { AuditLogModel } from '../models/System';
import { hashToken } from '../utils/security';
import type { AuthedRequest } from '../types';

export type { AuthedRequest };

export const SESSION_COOKIE_NAME = 'averiqo_session';

export function buildCookieOptions(req: Request, maxAgeMs: number) {
  const isHttps =
    req.secure ||
    req.headers['x-forwarded-proto'] === 'https' ||
    process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: (isHttps ? 'none' : 'lax') as 'none' | 'lax',
    partitioned: isHttps,
    path: '/',
    maxAge: maxAgeMs,
  };
}

export type PermissionAction =
  | 'read'
  | 'write'
  | 'create'
  | 'edit'
  | 'publish'
  | 'approve'
  | 'archive'
  | 'delete'
  | 'export'
  | 'reorder';

const LEGACY_MODULE_MAP: Record<string, string[]> = {
  homepage: ['pages'],
  sliders: ['pages'],
  services: ['content', 'pages'],
  industries: ['content', 'pages'],
  customers: ['content', 'crm'],
  reviews: ['content'],
  partners: ['content', 'crm'],
  statistics: ['content'],
  case_studies: ['content'],
  animations: ['settings', 'pages'],
};

export function hasPermission(
  permissions: string[],
  moduleName: string,
  action: PermissionAction
): boolean {
  if (permissions.includes('*')) return true;
  const candidates = [moduleName, ...(LEGACY_MODULE_MAP[moduleName] || [])];
  for (const mod of candidates) {
    if (permissions.includes(`${mod}:*`)) return true;
    if (permissions.includes(`${mod}:${action}`)) return true;
    if (action === 'read' && permissions.includes(`${mod}:write`)) return true;
    if (
      ['create', 'edit', 'publish', 'approve', 'archive', 'delete', 'reorder'].includes(action) &&
      permissions.includes(`${mod}:write`)
    ) {
      return true;
    }
    if (action === 'export' && permissions.includes(`${mod}:read`)) return true;
  }
  return false;
}

export function verifyCsrfProtection(req: Request, res: Response, next: NextFunction): void {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    next();
    return;
  }

  const cookieToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (!cookieToken) {
    next();
    return;
  }

  const xRequestedWith = req.headers['x-requested-with'];
  if (xRequestedWith) {
    next();
    return;
  }

  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] as string) || req.headers.host;
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost === host) {
        next();
        return;
      }
    } catch {
      // fall through
    }
  }

  if (!origin) {
    next();
    return;
  }

  res.status(403).json({ message: 'Cross-site request verification failed.' });
}

export async function requireAdminAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const rawToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (!rawToken || typeof rawToken !== 'string') {
    res.status(401).json({ message: 'Authentication required.' });
    return;
  }

  const tokenHash = hashToken(rawToken);
  const session = await SessionModel.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  }).lean();

  if (!session) {
    res.status(401).json({ message: 'Session expired or invalid.' });
    return;
  }

  const user = await UserModel.findById(session.userId).lean();
  if (!user || !user.isActive) {
    res.status(401).json({ message: 'Account disabled or unavailable.' });
    return;
  }

  const role = await RoleModel.findById(user.roleId).lean();
  req.admin = {
    userId: String(user._id),
    email: user.email,
    name: user.name,
    roleSlug: user.roleSlug,
    roleName: role?.name || user.roleSlug,
    permissions: role?.permissions || [],
    sessionId: String(session._id),
  };

  next();
}

export function requirePermission(moduleName: string, action: PermissionAction) {
  return (req: AuthedRequest, res: Response, next: NextFunction): void => {
    if (!req.admin) {
      res.status(401).json({ message: 'Authentication required.' });
      return;
    }
    if (!hasPermission(req.admin.permissions, moduleName, action)) {
      res.status(403).json({ message: `Insufficient permissions for ${moduleName}:${action}.` });
      return;
    }
    next();
  };
}

export async function logAudit(params: {
  req?: AuthedRequest;
  action: string;
  module: string;
  targetId?: string;
  details?: Record<string, unknown>;
}): Promise<void> {
  try {
    await AuditLogModel.create({
      actorId: params.req?.admin?.userId || '',
      actorEmail: params.req?.admin?.email || 'system',
      actorRole: params.req?.admin?.roleSlug || 'system',
      action: params.action,
      module: params.module,
      targetId: params.targetId || '',
      details: params.details || {},
      ipAddress: params.req?.ip || '',
    });
  } catch {
    // Non-blocking audit logging
  }
}
