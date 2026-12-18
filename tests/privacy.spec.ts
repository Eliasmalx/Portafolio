import { test, expect } from '@playwright/test';
import config from '../vercel.json' with { type: 'json' };
import { filterVisit } from '../src/data/analytics';

test('contact events cannot be sent as page views', () => {
  expect(
    filterVisit({ type: 'event', url: '/#contact' }, 'https://example.org'),
  ).toBeNull();
});

test('privacy notice works independently of analytics', async ({ page }) => {
  const requests: string[] = [];
  await page.route('**/_vercel/**', async (route) => {
    requests.push(new URL(route.request().url()).pathname);
    await route.abort();
  });
  for (const path of ['/', '/en/', '/servicios/', '/missing-page-check/']) {
    requests.length = 0;
    await page.goto(path);
    const notice = page.locator('.privacy');
    const missing = path === '/missing-page-check/';
    const enabled = process.env.VERCEL_ENV === 'production' && !missing;
    expect(requests).toEqual(enabled ? ['/_vercel/insights/script.js'] : []);
    if (missing) {
      await expect(notice).toHaveCount(0);
      continue;
    }
    const summary = notice.locator('summary');
    await expect(summary).toHaveText(
      path === '/en/' ? 'Privacy' : 'Privacidad',
    );
    await summary.press('Enter');
    await expect(notice.locator('#privacy-info')).toBeVisible();
    await expect(notice.getByRole('link', { name: /Vercel/ })).toHaveAttribute(
      'href',
      'https://vercel.com/docs/analytics/privacy-policy',
    );
  }
});

test('contact opens privacy and legal information without scripts', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    for (const path of ['/', '/en/', '/servicios/']) {
      for (const width of [375, 1440]) {
        await page.setViewportSize({ width, height: 812 });
        await page.goto(path);
        const row = await page
          .locator('.notices summary')
          .evaluateAll((items) =>
            items.map((item) => item.getBoundingClientRect().top),
          );
        expect(row).toHaveLength(2);
        expect(row[0]).toBe(row[1]);
        const info = page.locator('#privacy-info');
        await page.locator('#contact .privacy-link').press('Enter');
        await expect(info).toBeVisible();
        await expect(info).toContainText('Gmail (Google)');
        await expect(info).toContainText('WhatsApp');
        await expect(info).toContainText(
          path === '/en/'
            ? 'recruitment process ends'
            : 'al terminar cada proceso de selección',
          { ignoreCase: true },
        );
        const email = info.locator('a[href^="mailto:"]');
        await expect(email).toHaveAttribute(
          'href',
          'mailto:' + (await email.innerText()),
        );
        await expect(email).toHaveCSS('display', 'block');
        await expect(info).toContainText(
          path === '/en/' ? 'six months' : 'seis meses',
        );
        await expect(
          info.locator('a[href="https://www.aepd.es/"]'),
        ).toBeVisible();
        const legal = page.locator('.legal summary');
        await expect(legal).toHaveText(
          path === '/en/' ? 'Legal notice' : 'Aviso legal',
        );
        await legal.press('Enter');
        await expect(page.locator('.legal p').first()).toBeVisible();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }
    }
  } finally {
    await page.close();
  }
});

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
      body: html
        .replace(' data-analytics="enabled"', '')
        .replace(/<details class="privacy">[\s\S]*?<\/details>/, '')
        .replace('<html ', '<html data-analytics="enabled" '),
    });
  });
  const script = page.waitForRequest('**/_vercel/insights/script.js');
  await page.goto('/en/?private=example#secret');
  await expect(page.locator('.privacy')).toHaveCount(0);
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
