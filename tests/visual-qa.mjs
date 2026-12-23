import { chromium } from 'playwright';
import fs from 'node:fs';

const base = process.env.QA_BASE || 'http://127.0.0.1:4173/';
const outDir = '/tmp/boundarylab-visual';
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const errors = [];

async function attach(page) {
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
}

async function shot(page, name) {
  await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
}

const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 } });
await attach(desktop);
await desktop.goto(base, { waitUntil: 'networkidle' });
await desktop.getByRole('heading', { name: /Welcome back/ }).waitFor();
await shot(desktop, '01-dashboard');

await desktop.getByRole('button', { name: 'Quick Practice' }).click();
await desktop.getByRole('button', { name: 'Submit Answer' }).waitFor();
const strike = desktop.getByRole('button', { name: /Strike through choice/ }).first();
await strike.waitFor();
const strikeBox = await strike.boundingBox();
const choiceBox = await desktop.locator('.choice-row').first().boundingBox();
if (!strikeBox || !choiceBox) throw new Error('choice row or strike button missing');
if (strikeBox.x < choiceBox.x + choiceBox.width - 80) {
  throw new Error(`strike button is not inline on the right: strike.x=${strikeBox.x} rowRight=${choiceBox.x + choiceBox.width}`);
}
const stacked = await desktop.locator('button', { hasText: /^Strike$/ }).count();
if (stacked) throw new Error('found stacked Strike text buttons');
await shot(desktop, '02-quiz-question');

await desktop.locator('.choice').first().click();
await desktop.getByRole('button', { name: 'Submit Answer' }).click();
await desktop.getByRole('heading', { name: 'Governing rule' }).waitFor();
await shot(desktop, '03-quiz-walkthrough');
await desktop.getByRole('button', { name: 'Exit' }).click();

await desktop.getByRole('button', { name: 'Calculator Lab', exact: true }).click();
await desktop.getByRole('heading', { name: 'Algebraic & RPN' }).waitFor();
await shot(desktop, '04-calculator');

await desktop.getByRole('button', { name: 'Decision Trees', exact: true }).click();
await desktop.getByRole('button', { name: 'Yes' }).click();
await shot(desktop, '05-trees');

await desktop.getByRole('button', { name: 'Binder & Weak Spots', exact: true }).click();
await desktop.getByRole('heading', { name: 'My Binder Crosswalk' }).waitFor();
await shot(desktop, '06-binder');

await desktop.getByRole('button', { name: 'Quiz Center', exact: true }).click();
await shot(desktop, '07-quiz-center');

await desktop.getByRole('button', { name: 'Oregon' }).click();
await desktop.getByRole('button', { name: 'Dashboard', exact: true }).click();
await shot(desktop, '08-oregon-dashboard');

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await attach(mobile);
await mobile.goto(base, { waitUntil: 'networkidle' });
await mobile.getByRole('heading', { name: /Welcome back/ }).waitFor();
await shot(mobile, '09-mobile-dashboard');
await mobile.getByRole('button', { name: 'Quiz', exact: true }).click();
await mobile.getByRole('button', { name: 'Start' }).first().click();
await mobile.getByRole('button', { name: 'Submit Answer' }).waitFor();
await shot(mobile, '10-mobile-quiz');

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('visual QA passed');
console.log(outDir);
