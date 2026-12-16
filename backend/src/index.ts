import { backendApp, ensureBackendReady } from './app';
import { getEnvConfig } from './config/env';
import { logger } from './utils/logger';

async function start() {
  const { port } = getEnvConfig();
  await ensureBackendReady();
  backendApp.listen(port, '0.0.0.0', () => {
    logger.info(`AVERIQO Backend API listening on port ${port}`);
  });
}

start().catch((err) => {
  logger.error('Failed to start AVERIQO backend', err);
  process.exit(1);
});
