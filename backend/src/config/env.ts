export interface EnvConfig {
  nodeEnv: string;
  port: number;
  mongodbUri: string;
  sessionSecret: string;
  allowedOrigins: string[];
  appUrl: string;
  storageDriver: string;
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPass: string;
  smtpFrom: string;
  turnstileSecretKey: string;
}

export function getEnvConfig(): EnvConfig {
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.BACKEND_PORT || process.env.PORT || 4000),
    mongodbUri: process.env.MONGODB_URI?.trim() || '',
    sessionSecret: process.env.SESSION_SECRET?.trim() || '',
    allowedOrigins,
    appUrl: process.env.APP_URL?.trim() || '',
    storageDriver: process.env.STORAGE_DRIVER?.trim() || 'local',
    smtpHost: process.env.SMTP_HOST?.trim() || '',
    smtpPort: Number(process.env.SMTP_PORT || 587),
    smtpUser: process.env.SMTP_USER?.trim() || '',
    smtpPass: process.env.SMTP_PASS?.trim() || '',
    smtpFrom: process.env.SMTP_FROM?.trim() || 'AVERIQO TECHNOLOGIES <noreply@averiqo.com>',
    turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY?.trim() || '',
  };
}
