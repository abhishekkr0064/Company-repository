import { z } from 'zod';

export const setupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  password: z.string().min(10, 'Password must be at least 10 characters.'),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  totpCode: z.string().trim().optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please provide a valid email.'),
});

export const resetPasswordSchema = z.object({
  token: z.string().trim().min(1, 'Valid token is required.'),
  password: z.string().min(10, 'Password must be at least 10 characters.'),
});
