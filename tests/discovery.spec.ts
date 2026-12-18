import { expect, test } from '@playwright/test';

test('legacy bookmarks and internal destinations work without JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    const routes = ['/', '/en/', '/servicios/'];
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      const links = await page.locator('a[href]').evaluateAll((anchors) =>
        anchors
          .map((a) => new URL(a.getAttribute('href')!, location.href))
          .filter((url) => url.origin === location.origin)
          .map(({ pathname, hash }) => ({ pathname, hash })),
      );
      for (const { pathname, hash } of links) {
        if (pathname.endsWith('.pdf')) continue;
        expect(routes).toContain(pathname);
        if (hash) {
          expect(pathname).toBe(route);
          await expect(page.locator(hash)).toHaveCount(1);
        }
      }
      if (route === '/servicios/') continue;
      for (const id of [
        'main',
        'hero',
        'about',
        'projects',
        'skills',
        'experience',
        'contact',
      ]) {
        await expect(page.locator('#' + id)).toHaveCount(1);
      }
      await expect(page.locator('#experience')).toContainText('Kooyman B.V.');
      await expect(page.locator('.language-levels li')).toHaveText(
        route === '/'
          ? ['Español C2', 'Inglés B2', 'Papiamento C2', 'Neerlandés A2']
          : ['Spanish C2', 'English B2', 'Papiamento C2', 'Dutch A2'],
      );
      const cv = await page.locator('a[download]').first().getAttribute('href');
      expect(cv).toBe('/CV_Eliasmal_Rodriguez_FullStack.pdf');
      const pdf = await page.request.get(cv!);
      expect(pdf.status()).toBe(200);
      expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
    }
  } finally {
    await page.close();
  }
});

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
