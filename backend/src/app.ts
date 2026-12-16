import express, { type NextFunction, type Request, type Response } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import { buildCorsOptions } from './config/cors';
import { connectDB } from './database/connect';
import { verifyCsrfProtection } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';
import apiRouter from './routes';
import { ensureSeedData } from './seeds';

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

  app.use(cors(buildCorsOptions()));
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
  app.use('/api', apiRouter);
  app.use(errorHandler);

  return app;
}

export const backendApp = createExpressApp();
export default backendApp;
