import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const path of ['/', '/en/', '/servicios/']) {
  for (const width of [375, 1440]) {
    test(path + ' keyboard destinations at ' + width, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const menu = page.locator('header button');
      if (await menu.isVisible()) await menu.press('Enter');
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      ).toEqual([]);
      for (const link of await page.locator('nav a[href^="#"]').all()) {
        if (!(await link.isVisible())) await menu.press('Enter');
        const target = page.locator((await link.getAttribute('href'))!);
        await link.press('Enter');
        await expect(menu).toHaveAttribute('aria-expanded', 'false');
        await expect(target).toBeFocused();
        await expect(target).toHaveAccessibleName(
          await target.locator('h2').innerText(),
        );
        await expect(target).toBeInViewport();
        await expect(target).toHaveCSS('outline-style', 'solid');
        expect((await target.boundingBox())!.y).toBeGreaterThanOrEqual(
          (await page.locator('header').boundingBox())!.height,
        );
        if ((await target.getAttribute('id')) === 'contact') {
          await expect(target.locator('a[href^="mailto:"]')).toBeVisible();
          for (const channel of await target.locator('a[href]').all()) {
            await page.keyboard.press('Tab');
            await expect(channel).toBeFocused();
            await expect(channel).toBeInViewport();
            await expect(channel).toHaveCSS('outline-style', 'solid');
          }
        }
      }
    });
  }
}
