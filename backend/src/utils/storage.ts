import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const STORAGE_ROOT = process.env.STORAGE_DIR?.trim()
  ? path.resolve(process.env.STORAGE_DIR.trim())
  : path.resolve(__dirname, '..', '..', 'storage');
const PUBLIC_DIR = path.resolve(STORAGE_ROOT, 'public');
const PRIVATE_DIR = path.resolve(STORAGE_ROOT, 'private');

export async function ensureStorageDirs(): Promise<void> {
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.mkdir(PRIVATE_DIR, { recursive: true });
}

export function resolveSafeStoragePath(relativeKey: string, isPrivate: boolean): string {
  const baseDir = isPrivate ? PRIVATE_DIR : PUBLIC_DIR;
  const cleaned = path.basename(relativeKey).replace(/[^a-zA-Z0-9._-]/g, '_');
  const resolved = path.resolve(baseDir, cleaned);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

export async function saveUploadedFile(params: {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  isPrivate: boolean;
}): Promise<{
  filename: string;
  storageKey: string;
  url: string;
  driver: string;
}> {
  await ensureStorageDirs();
  const ext = path.extname(params.originalName).replace(/[^a-zA-Z0-9.]/g, '').slice(0, 12);
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const destPath = resolveSafeStoragePath(filename, params.isPrivate);
  await fs.writeFile(destPath, params.buffer);

  return {
    filename,
    storageKey: filename,
    url: params.isPrivate
      ? `/api/admin/files/private/${encodeURIComponent(filename)}`
      : `/api/public/media/${encodeURIComponent(filename)}`,
    driver: process.env.STORAGE_DRIVER || 'local',
  };
}

export async function readStoredFile(filename: string, isPrivate: boolean): Promise<Buffer> {
  const safePath = resolveSafeStoragePath(filename, isPrivate);
  return fs.readFile(safePath);
}

export async function deleteStoredFile(filename: string, isPrivate: boolean): Promise<void> {
  try {
    const safePath = resolveSafeStoragePath(filename, isPrivate);
    await fs.unlink(safePath);
  } catch {
    // Ignore missing local file
  }
}
