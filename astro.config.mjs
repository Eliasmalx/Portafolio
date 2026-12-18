// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  integrations:[sitemap()],
  site: 'https://portafolio-rouge-nine-49.vercel.app/',
  vite: {
    server: {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    },
  },
});
