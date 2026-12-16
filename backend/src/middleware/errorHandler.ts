import type { NextFunction, Request, Response } from 'express';
import { logger } from '../utils/logger';

export class AppError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = 'AppError';
    this.status = status;
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  const status = (err as { status?: number })?.status || 500;
  const message = err instanceof Error ? err.message : 'Internal server error';
  if (status >= 500) {
    logger.error('Unhandled API error', err);
  }
  res.status(status).json({ message });
}
