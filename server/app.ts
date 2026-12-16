import express, { type Request, type Response, type NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { connectDB } from './db/connect';
import { ensureSeedData } from './db/seed';
import { verifyCsrfProtection } from './middleware/auth';
import authRoutes from './routes/auth';
import publicRoutes from './routes/public';
import adminCmsRoutes from './routes/admin-cms';
import adminCrmRoutes from './routes/admin-crm';
import adminSystemRoutes from './routes/admin-system';

let readyPromise: Promise<void> | null = null;

export async function ensureBackendReady(): Promise<void> {
  if (!readyPromise) {
    readyPromise = (async () => {
      await connectDB();
      await ensureSeedData();
    })();
  }
  try {
    await readyPromise;
  } catch (err) {
    readyPromise = null;
    throw err;
  }
}

export function createExpressApp() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS'));
      },
      credentials: true,
    })
  );

  app.use(cookieParser());
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true, limit: '5mb' }));

  app.use(async (_req: Request, _res: Response, next: NextFunction) => {
    try {
      await ensureBackendReady();
      next();
    } catch (err) {
      next(err);
    }
  });

  app.use('/api', verifyCsrfProtection);

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 80,
    standardHeaders: true,
    legacyHeaders: false,
  });

  const leadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.use('/api/auth', authLimiter, authRoutes);
  app.use('/api/leads', leadLimiter);
  app.use('/api/admin', adminCmsRoutes);
  app.use('/api/admin', adminCrmRoutes);
  app.use('/api/admin', adminSystemRoutes);
  app.use('/api', publicRoutes);

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : 'Internal server error';
    const status = (err as { status?: number })?.status || 500;
    res.status(status).json({ message });
  });

  return app;
}

export const backendApp = createExpressApp();
export default backendApp;
