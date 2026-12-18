import { expect, test } from '@playwright/test';

for (const path of ['/', '/en/', '/servicios/']) {
  test(path + ' hero light and section entrances', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 1440, height: 812 });
    await page.goto(path);
    const grid = page.locator('.grid-background');
    const light = () =>
      grid.evaluate((el) => getComputedStyle(el, '::after').backgroundImage);
    const initial = await light();
    await page.mouse.move(550, 265);
    await expect.poll(light).not.toBe(initial);
    await page.evaluate(() =>
      window.scrollBy({ top: 80, behavior: 'instant' }),
    );
    await expect
      .poll(async () => {
        const box = await grid.boundingBox();
        const y = await grid.evaluate((el) =>
          parseFloat(getComputedStyle(el).getPropertyValue('--light-y')),
        );
        return Math.abs(y + box!.y - 265);
      })
      .toBeLessThan(1);
    await page.mouse.move(1, 1);
    await expect.poll(light).toBe(initial);
    await page.mouse.move(550, 265);
    await expect.poll(light).not.toBe(initial);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(light).toBe(initial);
    await page.setViewportSize({ width: 375, height: 812 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.mouse.move(160, 250);
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    expect(await light()).toBe(initial);
    const contact = page.locator('#contact');
    await contact.evaluate((el) => {
      el.addEventListener('animationstart', (event) => {
        if ((event as AnimationEvent).animationName === 'section-enter') {
          el.setAttribute('data-entered', 'yes');
        }
      });
      el.scrollIntoView({ behavior: 'instant' });
    });
    await expect(contact).toHaveAttribute('data-entered', 'yes');
    await expect(contact).toHaveCSS('opacity', '1');
    await expect.poll(light).toBe(initial);
  });
}
