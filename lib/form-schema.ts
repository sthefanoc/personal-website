import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  subject: z.enum(['general', 'project', 'opportunity', 'other']),
  message: z.string().trim().min(10).max(5000),
});
export const newsletterSchema = z.object({ email: z.email().max(254) });
export type ContactValues = z.infer<typeof contactSchema>;
export type FormResult = {
  status: 'success' | 'error';
  message: string;
  errors?: Record<string, string>;
};
