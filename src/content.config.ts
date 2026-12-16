import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), category: z.enum(['client', 'personal', 'secondary']), order: z.number().optional(), stack: z.array(z.string()), description: z.string(), descriptionEn: z.string().optional(), image: z.string(), url: z.string().url().optional(), github: z.string().url().optional(),
  }),
});

export const collections = { projects };
