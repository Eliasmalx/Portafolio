import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { z } from 'astro/zod';
const text = z.string().trim().min(1);
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      category: z.enum(['client', 'personal', 'secondary']),
      order: z.number().int().positive(),
      stack: z.array(text).min(1),
      description: text,
      descriptionEn: text,
      image: image(),
      url: z.httpUrl().optional(),
      github: z.httpUrl().optional(),
    }),
});

export const collections = { projects };
