import process from 'node:process';
import console from 'node:console';
import { preview } from 'astro';
import { chromium } from '@playwright/test';
const motion = process.argv.includes('--motion');
const server = await preview({ server: { host: '127.0.0.1', port: 4333 } });
let browser;
try {
  browser = await chromium.launch({
    channel: process.platform === 'win32' ? 'msedge' : 'chromium',
  });
  console.log(browser.version());
  for (const path of ['/', '/en/', '/servicios/'])
    for (const width of [375, 1440]) {
      const page = await browser.newPage({
        viewport: { width, height: 812 },
        reducedMotion: motion ? 'no-preference' : 'reduce',
      });
      await page.goto('http://127.0.0.1:' + server.port + path);
      await page.keyboard.press('Tab');
      const values = [];
      for (const link of await page
        .locator('main .button, .contact-links a')
        .all()) {
        await link.evaluate((a) => {
          a.focus();
          a.scrollIntoView({ block: 'center', behavior: 'instant' });
        });
        if (motion) {
          await link.hover();
          await link.evaluate(async (el) => {
            await Promise.all(
              el.getAnimations().map((animation) => animation.finished),
            );
          });
        }
        const box = await link.boundingBox();
        const png = (
          await page.screenshot({ animations: 'disabled' })
        ).toString('base64');
        const ratios = await page.evaluate(
          async ({ png, box }) => {
            /* global Image, document */
            const img = new Image();
            img.src = 'data:image/png;base64,' + png;
            await img.decode();
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            function lum(x, y) {
              const rgb = [
                ...ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data,
              ]
                .slice(0, 3)
                .map((v) => v / 255)
                .map((v) =>
                  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
                );
              return 0.05 + rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
            }
            const { x, y, width: w, height: h } = box;
            // Sample each edge midway: center of the 3px outline at offset 4px,
            // then compare with the inner gap and the outer background.
            return [
              [x + w / 2, y, 0, -1],
              [x + w / 2, y + h, 0, 1],
              [x, y + h / 2, -1, 0],
              [x + w, y + h / 2, 1, 0],
            ].map(([a, b, i, j]) => {
              const at = (d) => lum(a + i * d, b + j * d);
              const ratio = (a, b) => Math.max(a, b) / Math.min(a, b);
              return Math.min(ratio(at(5.5), at(2)), ratio(at(5.5), at(8.5)));
            });
          },
          { png, box },
        );
        const minimum = Math.min(...ratios);
        if (!(minimum >= 3)) process.exitCode = 1;
        values.push(minimum.toFixed(2));
      }
      if (values.length < 4) throw new Error('Missing controls on ' + path);
      // Minimum per control in DOM order, without rounding for the threshold.
      console.log(path, width, values.join(' '));
      await page.close();
    }
} finally {
  await browser?.close();
  await server.stop();
}
