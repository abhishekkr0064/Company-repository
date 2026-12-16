export const logger = {
  info(message: string, meta?: Record<string, unknown>) {
    if (process.env.NODE_ENV === 'test') return;
    console.info(JSON.stringify({ level: 'info', message, ...(meta || {}), ts: new Date().toISOString() }));
  },
  error(message: string, err?: unknown) {
    const detail = err instanceof Error ? err.message : String(err || '');
    console.error(JSON.stringify({ level: 'error', message, detail, ts: new Date().toISOString() }));
  },
};
