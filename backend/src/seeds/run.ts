import { connectDB, disconnectDB } from '../database/connect';
import { ensureSeedData } from './index';
import { logger } from '../utils/logger';

async function run() {
  await connectDB();
  await ensureSeedData();
  logger.info('AVERIQO database seed completed');
  await disconnectDB();
}

run().catch((err) => {
  logger.error('Database seed failed', err);
  process.exit(1);
});
