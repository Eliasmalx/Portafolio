/* global URL, console, fetch, AbortSignal */
import assert from 'node:assert/strict';
import config from '../astro.config.mjs';

const origin = new URL(config.site).origin;
const routes = ['/', '/en/', '/servicios/'];

async function read(path, type) {
  const response = await fetch(origin + path, {
    redirect: 'manual',
    signal: AbortSignal.timeout(15000),
  });
  console.log(path, response.status);
  assert.equal(response.status, 200, path + ': se esperaba HTTP 200');
  assert.match(response.headers.get('content-type') ?? '', type, path);
  assert.doesNotMatch(
    response.headers.get('x-robots-tag') ?? '',
    /\b(noindex|none)\b/i,
    path,
  );
  return response.text();
}

for (const path of routes) {
  const html = await read(path, /^text\/html\b/i);
  const links = html.match(/<link\b[^>]*>/gi) ?? [];
  const canonical = links.filter((tag) => /\srel=["']canonical["']/i.test(tag));
  assert.equal(canonical.length, 1, path + ': se esperaba una única canónica');
  assert.equal(
    canonical[0].match(/\shref=["']([^"']+)["']/i)?.[1],
    origin + path,
  );
  assert.match(html, /<title>[^<]*Ourense[^<]*<\/title>/i, path);
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (/\sname=["'](robots|googlebot)["']/i.test(tag)) {
      assert.doesNotMatch(tag, /\b(noindex|none)\b/i, path);
    }
  }
}

const robots = await read('/robots.txt', /^text\/plain\b/i);
const rules = robots
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);
assert.deepEqual(rules, [
  'User-agent: *',
  'Allow: /',
  'Sitemap: ' + origin + '/sitemap-index.xml',
]);

async function checkMap(path, expected) {
  const xml = await read(path, /^(application|text)\/xml\b/i);
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].trim(),
  );
  assert.deepEqual(
    locations.sort(),
    expected.map((route) => origin + route).sort(),
    path,
  );
}

await checkMap('/sitemap-index.xml', ['/sitemap-0.xml']);
await checkMap('/sitemap-0.xml', routes);
console.log(
  'SEO técnico verificado en ' + origin + '. No acredita indexación.',
);
