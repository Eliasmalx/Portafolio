import { z } from 'astro/zod';
const text = z.string().trim().min(1);
const priority = z.number().int().positive();
export const projectFields = z.object({
  title: text,
  category: z.enum(['client', 'personal', 'secondary']),
  order: priority,
  servicesOrder: priority.optional(),
  stack: z.array(text).min(1),
  description: text,
  descriptionEn: text,
  url: z.httpUrl().optional(),
  github: z
    .httpUrl()
    .regex(/^https:\/\/github\.com\/[a-z0-9-]+\/[a-z0-9_.-]+\/?$/i)
    .optional(),
});
