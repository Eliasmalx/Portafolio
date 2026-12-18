/* global URL, process, console, fetch, AbortSignal */
import config from '../astro.config.mjs';

const origin = new URL(process.argv[2] ?? config.site).origin;
const styles = new Set();
console.log(origin);

async function inspect(path, stylesheet = false) {
  const response = await fetch(new URL(path, origin), {
    redirect: 'manual',
    signal: AbortSignal.timeout(15000),
  });
  const policy = response.headers.get('cache-control') ?? '';
  const mime = response.headers.get('content-type') ?? '';
  const valid = stylesheet
    ? mime.startsWith('text/css') &&
      /\bimmutable\b/i.test(policy) &&
      /\bmax-age=31536000\b/i.test(policy)
    : mime.startsWith('text/html') &&
      /\b(no-cache|max-age=0)\b/i.test(policy) &&
      !/\bimmutable\b/i.test(policy);
  console.log(path, response.status, policy || '(sin Cache-Control)');
  if (response.status !== 200 || !valid) process.exitCode = 1;
  if (stylesheet || !response.ok) {
    await response.body?.cancel();
    return;
  }
  const html = await response.text();
  for (const [, href] of html.matchAll(
    /href=["'](\/_astro\/[\w.-]+\.css)["']/g,
  )) {
    styles.add(href);
  }
}

for (const path of ['/', '/en/', '/servicios/']) await inspect(path);
if (!styles.size) throw new Error('No se encontró CSS versionado de Astro.');
for (const path of styles) await inspect(path, true);
