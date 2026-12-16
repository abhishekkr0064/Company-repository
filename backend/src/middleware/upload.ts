import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';

export const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX resume files up to 5MB are allowed.'));
    }
  },
});

export const mediaUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

export function optionalResumeUpload(req: Request, res: Response, next: NextFunction): void {
  const contentType = req.headers['content-type'] || '';
  if (contentType.includes('multipart/form-data')) {
    resumeUpload.single('resume')(req, res, (err) => {
      if (err) {
        res.status(400).json({ message: err.message });
        return;
      }
      next();
    });
  } else {
    next();
  }
}
