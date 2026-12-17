import type { APIRoute } from 'astro';

const site = 'https://portafolio-rouge-nine-49.vercel.app';

export const GET: APIRoute = () => {
  const urls = ['/', '/servicios'];
  const body = urls
    .map((path) => `  <url><loc>${site}${path}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
