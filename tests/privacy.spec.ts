import { test, expect } from '@playwright/test';
import config from '../vercel.json' with { type: 'json' };

test('production privacy policy filters visits before sending', async ({
  page,
}) => {
  const headers = Object.fromEntries(
    config.headers[0].headers.map(({ key, value }) => [key, value]),
  );
  await page.route('**/_vercel/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  );
  await page.route('**/en/?*', async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({
      response,
      headers: { ...response.headers(), ...headers },
      body: html.replace('<html ', '<html data-analytics="enabled" '),
    });
  });
  const script = page.waitForRequest('**/_vercel/insights/script.js');
  await page.goto('/en/?private=example#secret');
  await expect(page.locator('header')).toBeVisible();
  const results = await page.evaluate(() => {
    const queue = Reflect.get(window, 'vaq') as [
      string,
      (event: { type: string; url: string }) => { url: string } | null,
    ][];
    const filter = queue.find(([name]) => name === 'beforeSend')?.[1];
    if (!filter) throw new Error('Missing Analytics filter');
    return [
      location.href,
      '/?q=x',
      '/servicios/#contact',
      '/private/123',
      'https://other.invalid/',
      'http://[',
    ].map((url) => filter({ type: 'pageview', url })?.url ?? null);
  });
  const origin = new URL(page.url()).origin;
  expect((await script).headers().referer).toBe(origin + '/');
  expect(results).toEqual([
    origin + '/en/',
    origin + '/',
    origin + '/servicios/',
    null,
    null,
    null,
  ]);
});
