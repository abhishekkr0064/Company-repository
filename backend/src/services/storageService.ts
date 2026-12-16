import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env';
import { storageConfig } from '../config/storage';

export async function ensureStorageDirs(): Promise<void> {
  await fs.mkdir(storageConfig.publicDir, { recursive: true });
  await fs.mkdir(storageConfig.privateDir, { recursive: true });
}

export function resolveSafeStoragePath(relativeKey: string, isPrivate: boolean): string {
  const baseDir = isPrivate ? storageConfig.privateDir : storageConfig.publicDir;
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
    driver: env.storageDriver,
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
