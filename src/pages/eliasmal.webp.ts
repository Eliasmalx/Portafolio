import { readFile } from 'node:fs/promises';

// Keep the original social preview URL independent of responsive variants.
export async function GET() {
  const image = await readFile('src/assets/eliasmal.webp');
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/webp' },
  });
}
