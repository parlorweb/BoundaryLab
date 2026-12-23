import { chromium } from 'playwright';
import fs from 'node:fs';

const base = 'http://127.0.0.1:5173/';
const outDir = '/tmp/boundarylab-qa';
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

const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await attach(desktop);
await desktop.goto(base, { waitUntil: 'networkidle' });
await desktop.getByRole('heading', { name: 'Study the weak spots first' }).waitFor();
await shot(desktop, '01-dashboard');

// exam tracks
await desktop.getByRole('button', { name: 'Exam Tracks' }).click();
await desktop.getByRole('heading', { name: 'NCEES Fundamentals of Surveying' }).waitFor();
await desktop.getByRole('heading', { name: 'NCEES Principles and Practice of Surveying' }).waitFor();
await desktop.getByRole('heading', { name: 'Oregon State-Specific PLS Exam' }).waitFor();
await desktop.getByLabel('Exam track').selectOption('fs');
await desktop.getByLabel('Exam track').selectOption('ps');
await desktop.getByLabel('Exam track').selectOption('or');
await shot(desktop, '02-tracks');

async function runMode(label, startName = 'Start') {
  await desktop.getByRole('button', { name: 'Quiz Center' }).click();
  const card = desktop.locator('.card', { hasText: label }).first();
  await card.getByRole('button', { name: startName }).click();
  await desktop.getByRole('button', { name: 'Exit' }).waitFor();
}

// MCQ with strike, flag, answer, persistence
await runMode('Multiple Choice');
await desktop.getByRole('button', { name: 'Strike' }).first().click();
await desktop.getByRole('button', { name: 'Flag' }).click();
const firstChoice = desktop.locator('button.choice').first();
await firstChoice.click();
await desktop.getByRole('button', { name: 'Submit' }).click();
await desktop.getByText('1. Problem type.').waitFor();
await shot(desktop, '03-mcq-walkthrough');
await desktop.getByRole('button', { name: 'Next' }).click();
await desktop.getByRole('button', { name: 'Exit' }).click();

const stored = await desktop.evaluate(() => localStorage.getItem('bl2_progress'));
if (!stored || stored === '{}') throw new Error('progress was not persisted');
await desktop.reload({ waitUntil: 'networkidle' });
const storedAfter = await desktop.evaluate(() => localStorage.getItem('bl2_progress'));
if (storedAfter !== stored) throw new Error('progress changed or disappeared after reload');

for (const [label, startName] of [
  ['Guided Step-by-Step', 'Start'],
  ['Timed Authority Lookup', 'Start timed'],
  ['Trap Spotter', 'Start'],
  ['Calculator Speed Drill', 'Start'],
  ['Full Timed Mock Exam', 'Start timed'],
]) {
  await runMode(label, startName);
  if (label === 'Guided Step-by-Step') {
    await desktop.getByRole('button', { name: 'Unlock next step' }).click();
  }
  if (label === 'Full Timed Mock Exam') {
    await desktop.getByRole('button', { name: 'Strike' }).first().click();
    await desktop.getByRole('button', { name: 'Flag' }).click();
  }
  const choice = desktop.locator('button.choice').first();
  if (await choice.count()) await choice.click();
  const submit = desktop.getByRole('button', { name: 'Submit' });
  if (await submit.isEnabled()) await submit.click();
  await shot(desktop, `mode-${label.replace(/\s+/g, '-').toLowerCase()}`);
  await desktop.getByRole('button', { name: 'Exit' }).click();
}

// decision trees
await desktop.getByRole('button', { name: 'Decision Trees', exact: true }).click();
await desktop.getByRole('button', { name: 'Yes' }).click();
await desktop.getByRole('button', { name: 'Restart' }).click();
await shot(desktop, '04-trees');

// calculator lab
await desktop.getByRole('button', { name: 'Calculator Lab', exact: true }).click();
await desktop.getByRole('button', { name: 'RPN' }).click();
await desktop.getByRole('button', { name: '3', exact: true }).click();
await desktop.getByRole('button', { name: 'ENTER', exact: true }).click();
await desktop.getByRole('button', { name: '8', exact: true }).click();
await desktop.getByRole('button', { name: '*', exact: true }).click();
const rpn = await desktop.getByTestId('calc-display').innerText();
if (rpn !== '24') throw new Error(`RPN 3 ENTER 8 * expected 24, got ${rpn}`);
await desktop.getByRole('button', { name: 'C', exact: true }).click();
await desktop.getByRole('button', { name: 'Algebraic' }).click();
await desktop.getByRole('button', { name: '4', exact: true }).click();
await desktop.getByRole('button', { name: '7', exact: true }).click();
await desktop.getByRole('button', { name: '.' }).click();
await desktop.getByRole('button', { name: '1', exact: true }).click();
await desktop.getByRole('button', { name: '5', exact: true }).click();
await desktop.getByRole('button', { name: '3', exact: true }).click();
await desktop.getByRole('button', { name: '0', exact: true }).click();
await desktop.getByRole('button', { name: 'DMS→DD' }).click();
const dd = Number(await desktop.getByTestId('calc-display').innerText());
if (Math.abs(dd - 47.258333) > 0.0001) throw new Error(`DMS conversion failed: ${dd}`);
await desktop.getByRole('button', { name: 'Rec' }).click();
await desktop.getByText('ΔN').waitFor();
await desktop.getByRole('button', { name: 'Pol' }).click();
await desktop.getByText('Azimuth').waitFor();
await desktop.getByLabel('My Allowed Calculator').selectOption('casio');
await desktop.getByLabel('My Allowed Calculator').selectOption('ti36x');
await desktop.getByLabel('My Allowed Calculator').selectOption('hp35s-rpn');
await shot(desktop, '05-calculator');

// binder persistence
await desktop.getByRole('button', { name: 'Binder & Weak Spots', exact: true }).click();
await desktop.getByLabel('ors-209-binder').fill('Blue binder');
await desktop.getByLabel('ors-209-tab').fill('Tab 4');
await desktop.reload({ waitUntil: 'networkidle' });
await desktop.getByRole('button', { name: 'Binder & Weak Spots', exact: true }).click();
const binderVal = await desktop.getByLabel('ors-209-binder').inputValue();
const tabVal = await desktop.getByLabel('ors-209-tab').inputValue();
if (binderVal !== 'Blue binder' || tabVal !== 'Tab 4') throw new Error('binder crosswalk did not persist');
await shot(desktop, '06-binder');

// theme
await desktop.getByRole('button', { name: 'Light' }).click();
await shot(desktop, '07-light');

// mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await attach(mobile);
await mobile.goto(base, { waitUntil: 'networkidle' });
await mobile.getByRole('heading', { name: 'Study the weak spots first' }).waitFor();
await mobile.screenshot({ path: `${outDir}/08-mobile-dashboard.png`, fullPage: true });
await mobile.getByRole('button', { name: 'Quiz', exact: true }).click();
await mobile.screenshot({ path: `${outDir}/09-mobile-quiz.png`, fullPage: true });

await browser.close();

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('browser QA passed');
console.log(`screenshots: ${outDir}`);
