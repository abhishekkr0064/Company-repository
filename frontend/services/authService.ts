import { apiRequest } from './apiClient';

export interface AuthAdminUser {
  id: string;
  name: string;
  email: string;
  roleSlug: string;
  roleName: string;
  permissions: string[];
  twoFactorEnabled: boolean;
}

export const authService = {
  getSetupStatus() {
    return apiRequest<{ needsSetup: boolean }>('/auth/setup-status');
  },
  setupSuperAdmin(payload: { name: string; email: string; password: string }) {
    return apiRequest<{ user: AuthAdminUser }>('/auth/setup', { method: 'POST', body: payload });
  },
  login(payload: { email: string; password: string; totpCode?: string }) {
    return apiRequest<{ user?: AuthAdminUser; requires2FA?: boolean }>('/auth/login', {
      method: 'POST',
      body: payload,
    });
  },
  logout() {
    return apiRequest<{ loggedOut: boolean }>('/auth/logout', { method: 'POST' });
  },
  me() {
    return apiRequest<{ user: AuthAdminUser }>('/auth/me');
  },
  setup2fa() {
    return apiRequest<{ secret: string; uri: string; qrDataUrl: string }>('/auth/2fa/setup', {
      method: 'POST',
    });
  },
  enable2fa(code: string) {
    return apiRequest<{ twoFactorEnabled: boolean }>('/auth/2fa/enable', {
      method: 'POST',
      body: { code },
    });
  },
  disable2fa() {
    return apiRequest<{ twoFactorEnabled: boolean }>('/auth/2fa/disable', { method: 'POST' });
  },
};
