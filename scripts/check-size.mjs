import { globSync, statSync } from 'node:fs';
import process from 'node:process';
import console from 'node:console';

// Uncompressed output: inline styles and scripts count toward their HTML page.
const budgets = [
  ['index.html', 32],
  ['en/index.html', 32],
  ['servicios/index.html', 26],
  ['404.html', 6],
];

function check(label, bytes, limitKiB) {
  const limit = limitKiB * 1024;
  console.log(`${label}: ${bytes} / ${limit} bytes`);
  if (bytes > limit) {
    console.error(`${label}: supera el presupuesto en ${bytes - limit} bytes`);
    process.exitCode = 1;
  }
}

for (const [file, limit] of budgets) {
  check(file, statSync('dist/' + file).size, limit);
}
const assets = globSync('dist/**/*.{css,js,mjs}');
check(
  'CSS + JS',
  assets.reduce((sum, file) => sum + statSync(file).size, 0),
  16,
);
