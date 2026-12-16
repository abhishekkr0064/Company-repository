import { backendApp, ensureBackendReady } from './app';

const port = Number(process.env.BACKEND_PORT || process.env.PORT || 4000);

async function start() {
  await ensureBackendReady();
  backendApp.listen(port, '0.0.0.0', () => {
    console.log(`AVERIQO Backend API listening on port ${port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start AVERIQO backend:', err);
  process.exit(1);
});
