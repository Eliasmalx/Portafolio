import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { projectFields } from './data/projectSchema';
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => projectFields.extend({ image: image() }),
});
export const collections = { projects };
