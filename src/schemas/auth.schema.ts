import { z } from 'zod';

export const AuthTokenSchema = z.object({
  token: z.string(),
});

export const AuthErrorSchema = z.object({
  reason: z.string(),
});

export type AuthToken = z.infer<typeof AuthTokenSchema>;
export type AuthError = z.infer<typeof AuthErrorSchema>;
