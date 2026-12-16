import { connectDB, disconnectDB } from '../database/connect';
import { ensureSeedData } from './seed';

async function run() {
  await connectDB();
  await ensureSeedData();
  console.log('AVERIQO database seed verified successfully.');
  await disconnectDB();
}

run().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
