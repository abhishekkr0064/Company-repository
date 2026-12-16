import path from 'node:path';

export const storageConfig = {
  rootDir: path.resolve(process.cwd(), 'storage'),
  publicDir: path.resolve(process.cwd(), 'storage', 'public'),
  privateDir: path.resolve(process.cwd(), 'storage', 'private'),
  maxMediaSizeBytes: 10 * 1024 * 1024,
  maxResumeSizeBytes: 5 * 1024 * 1024,
};
