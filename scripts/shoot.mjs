import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const base = 'https://mghalamchi.github.io/MG-potfolio/dashboards/';
const pages = [
  ['branches', 'branches-demo.html'],
  ['grading', 'grading-demo.html'],
  ['market', 'market-demo.html'],
];
const tmp = 'mockup/shots';
fs.mkdirSync(tmp, { recursive: true });
fs.mkdirSync('assets/shots', { recursive: true });

const browser = await chromium.launch();
for (const [name, file] of pages) {
  const page = await browser.newPage({ viewport: { width: 1360, height: 850 } });
  await page.goto(base + file, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2500);
  const raw = `${tmp}/${name}.jpg`;
  await page.screenshot({ path: raw, type: 'jpeg', quality: 70 });
  await page.close();
  execFileSync('cwebp', ['-quiet', '-q', '42', '-resize', '900', '0', raw, '-o', `assets/shots/${name}.webp`]);
  console.log('shot', name, fs.statSync(`assets/shots/${name}.webp`).size);
}
await browser.close();
