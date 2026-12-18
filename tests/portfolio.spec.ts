import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('responsive portrait keeps the original social image', async ({
  page,
}) => {
  for (const [path, width] of [
    ['/', 375],
    ['/en/', 1440],
  ] as const) {
    await page.setViewportSize({ width, height: 820 });
    await page.goto(path);
    const src = await page
      .locator('.about-photo')
      .evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        return img.currentSrc;
      });
    const image = await page.request.get(src);
    const original = await page.request.get('/eliasmal.webp');
    expect(original.headers()['content-type']).toContain('image/webp');
    expect(image.ok()).toBe(true);
    expect((await image.body()).length).toBeLessThan(
      (await original.body()).length,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/eliasmal\.webp$/,
    );
  }
});

for (const path of ['/', '/en/', '/servicios/']) {
  test(path + ' navigation', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(path);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [320, 375, 768, 800, 801, 1024, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      const menu = page.locator('header button');
      if (width <= 1250) {
        await menu.click();
        await page.keyboard.press('Escape');
        await expect(menu).toBeFocused();
        await expect(page.locator('nav')).toBeHidden();
        await menu.click();
      }
      await expect(page.locator('nav a[href="#contact"]')).toBeVisible();
      if (path != '/servicios/') {
        await expect(page.locator('a[download]')).toBeVisible();
        const services = page.locator('nav a[href="/servicios/"]');
        await expect(services).toBeVisible();
        await expect(services).toHaveText(
          path === '/en/' ? 'Services (Spanish)' : 'Servicios',
        );
      } else await expect(page.locator('nav a[href="/"]')).toBeVisible();
      await page.locator('nav a[href="#contact"]').click();
      await expect(page.locator('#contact')).toBeInViewport();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
      [],
    );
  });
}
for (const mode of ['blocked', 'write', 'invalid', 'observer', 'no-js']) {
  test('readable: ' + mode, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: mode !== 'no-js' });
    await page.addInitScript((m) => {
      if (m === 'blocked')
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw Error('blocked');
          },
        });
      if (m === 'write')
        Storage.prototype.setItem = () => {
          throw Error('quota');
        };
      if (m === 'invalid') localStorage.setItem('portfolio-language', 'fr');
      if (m === 'observer')
        Reflect.deleteProperty(window, 'IntersectionObserver');
    }, mode);
    await page.goto('/');
    for (const selector of ['h1', '#projects', '#contact']) {
      await expect(page.locator(selector)).toBeVisible();
      expect(
        await page.locator(selector).evaluate((el) => {
          for (let node: Element | null = el; node; node = node.parentElement)
            if (getComputedStyle(node).opacity === '0') return false;
          return true;
        }),
      ).toBe(true);
    }
    await page.close();
  });
}
test('languages, CV and commercial priority', async ({ page, request }) => {
  await page.goto('/');
  await page.locator('header a[href="/en/"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('I build');
  const pdf = await request.get(
    (await page.locator('[download]').getAttribute('href'))!,
  );
  expect((await pdf.body()).subarray(0, 4).toString()).toBe('%PDF');
  await page.locator('nav a[href="/servicios/"]').click();
  await expect(page.locator('.commercial-projects h3').first()).toHaveText(
    'SysDental',
  );
});

import { projectFields } from '../src/data/projectSchema';
import { serviceProjects, compareProjects } from '../src/data/projectOrder';
test('project priority is independent of input order', () => {
  const data = [6, 1, 3, 2, 5, 4].map((order) => ({
    id: String(order),
    data: { order },
  }));
  for (const input of [data, data.slice().reverse()])
    expect(
      input
        .sort(compareProjects)
        .slice(0, 5)
        .map((p) => p.id),
    ).toEqual(['1', '2', '3', '4', '5']);
});
test('static routes and metadata without scripts', async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 812 },
  });
  for (const path of ['/', '/en/', '/servicios/']) {
    await page.goto(path);
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute(
      'lang',
      path === '/en/' ? 'en' : 'es',
    );
    await expect(page.locator('link[hreflang]')).toHaveCount(
      path === '/servicios/' ? 0 : 2,
    );
    expect(
      new URL((await page.locator('link[rel=canonical]').getAttribute('href'))!)
        .pathname,
    ).toBe(path);
  }
  await page.close();
});

import { site, whatsappContact } from '../src/data/site';
test('optional WhatsApp and email fallback', async ({ page }) => {
  expect(whatsappContact(null)).toBeNull();
  await page.goto('/servicios/');
  const links = page.locator('a[href^="https://wa.me/"]');
  await expect(links).toHaveCount(site.whatsapp ? 2 : 0);
  if (site.whatsapp)
    await expect(links.first()).toHaveAttribute(
      'href',
      whatsappContact(site.whatsapp)!,
    );
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
});
test('responsive project screenshots decode on every page', async ({
  page,
}) => {
  for (const path of ['/', '/en/', '/servicios/']) {
    await page.goto(path);
    const images = page.locator('article img');
    await expect(images).toHaveCount(path === '/servicios/' ? 5 : 6);
    await images.evaluateAll((nodes) =>
      Promise.all(
        nodes.map(async (node) => {
          const img = node as HTMLImageElement;
          img.loading = 'eager';
          await img.decode();
          if (
            !img.srcset ||
            !img.currentSrc.endsWith('.webp') ||
            !img.hasAttribute('width') ||
            !img.hasAttribute('height')
          )
            throw Error(img.alt);
        }),
      ),
    );
  }
});

for (const path of ['/', '/en/', '/servicios/']) {
  test(
    path + ' keyboard, social metadata and responsive layout',
    async ({ page, request }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const canonical = new URL(
        (await page.locator('link[rel=canonical]').getAttribute('href'))!,
      );
      const image = new URL(
        (await page
          .locator('meta[property="og:image"]')
          .getAttribute('content'))!,
      );
      expect(image.origin).toBe(canonical.origin);
      expect(
        (await request.get(image.pathname)).headers()['content-type'],
      ).toContain('image/');
      expect(
        JSON.parse(
          await page.locator('script[type="application/ld+json"]').innerText(),
        )['@type'],
      ).toBe(path === '/servicios/' ? 'Service' : 'Person');
      for (const lang of ['es', 'en']) {
        const alternate = page.locator('link[hreflang="' + lang + '"]');
        if (path === '/servicios/') await expect(alternate).toHaveCount(0);
        else
          await expect(alternate).toHaveAttribute(
            'href',
            canonical.origin + (lang === 'es' ? '/' : '/en/'),
          );
      }
      await page.keyboard.press('Tab');
      await expect(page.locator('.skip')).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
      await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
      if (path !== '/servicios/')
        await page
          .locator('.about-photo')
          .evaluate((el) => (el as HTMLImageElement).decode());
      await page
        .locator('.contact-links span')
        .first()
        .evaluate(
          (el) => (el.textContent = 'longaddress'.repeat(7) + '@example.com'),
        );
      for (const width of [320, 375, 768, 800, 801, 1024, 1440]) {
        await page.setViewportSize({ width, height: 820 });
        for (const zoom of [1, 2]) {
          const overflow = await page.evaluate((z) => {
            document.body.style.zoom = String(z);
            return document.documentElement.scrollWidth - innerWidth;
          }, zoom);
          expect(
            overflow,
            'width ' + width + ' zoom ' + zoom,
          ).toBeLessThanOrEqual(1);
        }
      }
    },
  );
}

for (const path of ['/', '/en/', '/servicios/']) {
  test(
    path + ' reduced motion on load, pointer movement and scrolling',
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const grid = page.locator('.grid-background');
      const background = () =>
        grid.evaluate((el) => getComputedStyle(el, '::after').backgroundImage);
      const initial = await background();
      await page.mouse.move(260, 240);
      await page.mouse.move(450, 360);
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await expect(page.locator('#contact')).toBeInViewport();
      expect(await background()).toBe(initial);
      await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
      await expect(page.locator('main section').first()).toHaveCSS(
        'animation-name',
        'none',
      );
      await expect(page.locator('.actions .button').first()).toHaveCSS(
        'transition-duration',
        '0s',
      );
    },
  );
}

test('BonTrato links to its public BonSell repository', async ({ page }) => {
  for (const route of ['/', '/en/', '/servicios/']) {
    await page.goto(route);
    const card = page.locator('article').filter({ hasText: 'BonTrato' });
    const link = card.getByRole('link', { name: /GitHub/ });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      'href',
      'https://github.com/Eliasmalx/BonSell',
    );
  }
});

test('invalid project metadata cannot reach a card', () => {
  const entry = {
    title: 'Example',
    category: 'personal',
    order: 1,
    stack: ['Astro'],
    description: 'Texto',
    descriptionEn: 'Text',
  };
  expect(projectFields.safeParse(entry).success).toBe(true);
  for (const invalid of [
    { title: ' ' },
    { stack: [] },
    { order: 0 },
    { servicesOrder: -1 },
    { github: 'https://example.com/a/b' },
    { descriptionEn: '' },
    { caseStudy: { es: { challenge: 'Reto' } } },
  ])
    expect(projectFields.safeParse({ ...entry, ...invalid }).success).toBe(
      false,
    );
});
test('bilingual case studies work without scripts and keep private projects separate', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    for (const [path, title, outcome] of [
      ['/', 'Caso de estudio', 'Resultado'],
      ['/en/', 'Case study', 'Outcome'],
    ]) {
      await page.goto(path);
      const studies = page.locator('.case-study');
      await expect(studies).toHaveCount(5);
      await expect(
        page
          .locator('.project-card')
          .filter({ hasText: 'MisHoras' })
          .locator('details, a'),
      ).toHaveCount(0);
      for (const width of [375, 1440]) {
        await page.setViewportSize({ width, height: 812 });
        for (const study of await studies.all()) {
          const summary = study.locator('summary');
          await expect(summary).toHaveText(title);
          await summary.press('Enter');
          await expect(study.locator('dt').last()).toHaveText(outcome);
          await expect(study.locator('dd')).toHaveCount(4);
          await expect(study.locator('dd').last()).toBeVisible();
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(width);
          await summary.press('Enter');
          await expect(study.locator('dl')).toBeHidden();
        }
      }
    }
    await page.goto('/servicios/');
    await expect(page.locator('.case-study')).toHaveCount(0);
  } finally {
    await page.close();
  }
});

test('services use independent priorities and omit unlisted projects', () => {
  const items = [undefined, 6, 5, 4, 3, 2, 1].map((servicesOrder, order) => ({
    id: String(order),
    data: { order, servicesOrder },
  }));
  expect(serviceProjects(items).map((p) => p.data.servicesOrder)).toEqual([
    1, 2, 3, 4, 5,
  ]);
});
test('EventoTech opens the public website in all three views', async ({
  page,
}) => {
  for (const route of ['/', '/en/', '/servicios/']) {
    await page.goto(route);
    const link = page
      .locator('article')
      .filter({ hasText: 'EventoTech' })
      .getByRole('link');
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      'href',
      'https://eventotech-web.onrender.com/',
    );
  }
});
test('cards without a public repository keep their descriptions', async ({
  page,
}) => {
  for (const route of ['/', '/en/']) {
    await page.goto(route);
    for (const name of ['EventoTech', 'MisHoras']) {
      const card = page.locator('article').filter({ hasText: name });
      await expect(card.locator('p:not(.tag)')).toBeVisible();
      await expect(card.locator('a[href*="github.com"]')).toHaveCount(0);
    }
  }
});

for (const width of [375, 1440]) {
  test(
    'services: contact and return to profile at ' + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 820 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/servicios/');
      const cards = page.locator('.commercial-projects');
      await expect(
        cards.getByRole('link', { name: 'Visitar web de EventoTech' }),
      ).toBeVisible();
      await expect(
        cards.getByRole('link', { name: 'Ver código en GitHub de BonTrato' }),
      ).toBeVisible();
      await expect(
        cards.locator('article').filter({ hasText: 'BonTrato' }),
      ).toContainText('Sin demostración pública');
      for (const topic of ['preparar una propuesta', 'después de publicar']) {
        const summary = page.locator('summary').filter({ hasText: topic });
        await summary.focus();
        await page.keyboard.press('Enter');
        await expect(summary.locator('..').locator('p')).toBeVisible();
      }
      await page.locator('.actions a[href="#contact"]').click();
      const contact = page.locator('#contact');
      await expect(contact).toBeInViewport();
      const email = contact.locator('a[href^="mailto:"]');
      await expect(email).toHaveAttribute('href', 'mailto:' + site.email);
      await expect(email).toBeVisible();
      if (site.whatsapp) {
        const whatsapp = contact.locator('.whatsapp-link');
        await expect(whatsapp).toBeVisible();
        await expect(whatsapp).toHaveAccessibleName('Hablemos por WhatsApp');
        const target = new URL((await whatsapp.getAttribute('href'))!);
        expect(target.origin).toBe('https://wa.me');
        expect(target.pathname).toBe('/' + site.whatsapp);
        expect(target.searchParams.get('text')).toContain('mi negocio');
      }
      await contact.locator('a[href="/"]').click();
      await expect(page).toHaveURL('/');
      await expect(page.locator('a[download]')).toBeVisible();
    },
  );
}
