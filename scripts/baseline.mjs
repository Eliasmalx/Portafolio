import { mkdir, writeFile } from 'node:fs/promises';
import process from 'node:process';
import console from 'node:console';
import { preview } from 'astro';
import { chromium } from '@playwright/test';

const output = 'test-results/baseline';
await mkdir(output, { recursive: true });
const server = await preview({ server: { host: '127.0.0.1', port: 4333 } });
let browser;
try {
  browser = await chromium.launch({
    channel: process.platform === 'win32' ? 'msedge' : 'chromium',
  });
  const results = [];
  for (const [name, path] of [
    ['es', '/'],
    ['en', '/en/'],
    ['servicios', '/servicios/'],
  ]) {
    for (const width of [375, 1440]) {
      const page = await browser.newPage({
        viewport: { width, height: width === 375 ? 812 : 900 },
        reducedMotion: 'reduce',
        deviceScaleFactor: 1,
      });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      const response = await page.goto(
        `http://127.0.0.1:${server.port}${path}`,
      );
      if (response?.status() !== 200)
        throw new Error(`${path}: ${response?.status()}`);
      await page.locator('img').evaluateAll(async (images) => {
        await Promise.all(
          images.map((image) => {
            image.loading = 'eager';
            return image.decode();
          }),
        );
      });
      const file = `${name}-${width}.png`;
      await page.screenshot({ path: output + '/' + file, fullPage: true });
      const size = await page.locator('html').evaluate((root) => ({
        height: root.scrollHeight,
        overflow: root.scrollWidth - root.clientWidth,
        images: root.querySelectorAll('img').length,
      }));
      results.push({ file, width, ...size, errors: errors.length });
      if (errors.length || size.overflow > 0) {
        console.error(file, size, errors);
        process.exitCode = 1;
      }
      await page.close();
    }
  }
  console.table(results);
  const report = { node: process.version, browser: browser.version(), results };
  await writeFile(output + '/report.json', JSON.stringify(report, null, 2));
} finally {
  try {
    await browser?.close();
  } finally {
    await server.stop();
  }
}
