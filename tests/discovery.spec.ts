import { expect, test } from '@playwright/test';

test('public routes, sitemap discovery and missing pages', async ({
  page,
  request,
}) => {
  const urls = [];
  for (const path of ['/', '/en/', '/servicios/']) {
    await page.goto(path);
    await expect(page).toHaveTitle(/Ourense/);
    const url = new URL(
      (await page.locator('link[rel=canonical]').getAttribute('href'))!,
    );
    expect(url.pathname).toBe(path);
    urls.push(url.href);
    if (path === '/servicios/') continue;
    const experience = page.locator('#experience');
    await expect(experience).toContainText(
      path === '/' ? 'julio 2026' : 'July 2026',
    );
    await expect(experience).toContainText('4Geeks Academy');
    await expect(experience).toContainText('BIG School');
  }
  const origin = new URL(urls[0]).origin;
  expect(await (await request.get('/robots.txt')).text()).toContain(
    'Sitemap: ' + origin + '/sitemap-index.xml',
  );
  for (const path of ['/sitemap-index.xml', '/sitemap.xml']) {
    expect(await (await request.get(path)).text()).toContain(
      '<loc>' + origin + '/sitemap-0.xml</loc>',
    );
  }
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(),
  ).toEqual(urls.sort());
  const missing = await page.goto('/missing-page-check/');
  expect(missing?.status()).toBe(404);
  await expect(page.locator('meta[name=robots]')).toHaveAttribute(
    'content',
    'noindex',
  );
  await expect(page.locator('link[rel=canonical]')).toHaveCount(0);
  await expect(page.locator('main a')).toHaveAttribute('href', '/');
});
