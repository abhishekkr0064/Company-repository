import type { CorsOptions } from 'cors';
import { getEnvConfig } from './env';

export function buildCorsOptions(): CorsOptions {
  const { allowedOrigins } = getEnvConfig();
  return {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  };
}
