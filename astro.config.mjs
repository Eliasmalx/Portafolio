// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: {
    server: {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    },
  },
});
