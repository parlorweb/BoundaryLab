// Browser checks for the PR #2 review fixes. Run against `npm run preview`.
// Set QA_VIDEO_DIR to also record a slowed-down walkthrough with a visible cursor.
import { chromium } from 'playwright';
import fs from 'node:fs';

const base = process.env.QA_BASE || 'http://127.0.0.1:4173/';
const videoDir = process.env.QA_VIDEO_DIR;
const outDir = '/tmp/boundarylab-review-fixes';
fs.mkdirSync(outDir, { recursive: true });

const viewport = { width: 1440, height: 960 };
const browser = await chromium.launch({ headless: true, slowMo: videoDir ? 450 : 0 });
const errors = [];

async function newPage(size) {
  const context = await browser.newContext({
    viewport: size,
    ...(videoDir ? { recordVideo: { dir: videoDir, size } } : {}),
  });
  // Keeps shuffled sets in bank order so the run is repeatable.
  await context.addInitScript(() => { Math.random = () => 0.999999; });
  if (videoDir) {
    await context.addInitScript(() => {
      addEventListener('DOMContentLoaded', () => {
        const dot = document.createElement('div');
        dot.style.cssText = 'position:fixed;z-index:9999;width:22px;height:22px;margin:-11px;border-radius:50%;background:rgba(255,200,0,.55);border:2px solid #fff;pointer-events:none';
        document.body.append(dot);
        addEventListener('mousemove', (e) => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; }, true);
      });
    });
  }
  const page = await context.newPage();
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`console: ${msg.text()}`); });
  await page.goto(base, { waitUntil: 'networkidle' });
  return page;
}

function check(condition, message) {
  if (!condition) throw new Error(message);
  console.log(`ok - ${message}`);
}

const page = await newPage(viewport);
const button = (name, exact = true) => page.getByRole('button', { name, exact });
const progress = () => page.evaluate(() => JSON.parse(localStorage.getItem('bl2_progress') || '{}'));
const activeTrack = () => page.locator('.exam-picker [aria-pressed="true"]').innerText();
const coach = async () => (await page.locator('.keystrokes li').allInnerTexts()).join(' | ');
const shot = (name) => page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });

// 1. Track switching, starting from the default Oregon selection
check((await activeTrack()) === 'Oregon', 'Oregon is the default track');
await button('Exam Tracks').click();
await button('Practice FS').click();
check((await activeTrack()) === 'FS', 'Practice FS switches the header to FS');
check((await page.locator('.prompt').innerText()).includes('Law of Sines'), 'Practice FS opens FS questions');

// Hint, then 4. confidence is set before submitting
await button('Hint').click();
check((await page.getByTestId('hint-panel').innerText()).includes('a/sinA'), 'Hint shows question-specific text');
await button('Hide Hint').click();
await page.locator('.choice').first().click();
const ratings = page.getByRole('group', { name: /^Confidence/ });
await ratings.getByRole('button', { name: '5' }).click();
await shot('confidence-before-submit');
await button('Submit Answer').click();
let saved = await progress();
check(Object.keys(saved).join() === 'fs:q1', 'the answer is recorded once, under FS');
check(saved['fs:q1'].confidence === 5 && saved['fs:q1'].lastQuality === 5, 'confidence 5 reaches the SM-2 schedule');
await button('Next Question').click();
check((await ratings.locator('[aria-pressed="true"]').innerText()) === '3', 'confidence resets for the next question');
await button('Exit').click();

await button('Exam Tracks').click();
await page.getByRole('button', { name: /Item 4: Unwritten Transfers/ }).click();
check((await activeTrack()) === 'Oregon', 'an Oregon topic opened from FS switches the track back');
check((await page.locator('.question-meta').innerText()).includes('Item 4'), 'the topic set has its own questions');
await button('Exit').click();

// 2 and 3. Lookup questions are answerable and graded by exact authority
await button('Quiz Center').click();
await page.locator('.mode-row', { hasText: 'Timed Authority Lookup' }).getByRole('button').click();
for (let i = 0; i < 2; i += 1) {
  await page.getByRole('button', { name: /^[A-Z] OAR 820/ }).click();
  await button('Submit Answer').click();
  check(await page.getByText('Correct.', { exact: true }).isVisible(), `lookup ${i + 1}: the exact authority is accepted`);
  await button('Next Question').click();
}
await page.getByRole('button', { name: /^[A-Z] ORS 368/ }).click();
await button('Submit Answer').click();
check(await page.getByText('Not quite.').isVisible(), 'ORS 368 is wrong when ORS 92 is expected');
check((await page.locator('.choice.correct').innerText()).includes('ORS 92'), 'the expected authority is highlighted');
await page.locator('.choice.correct').scrollIntoViewIfNeeded();
await page.screenshot({ path: `${outDir}/lookup-wrong-chapter.png` });
saved = await progress();
check(!saved['or:OR-02'].missed && saved['or:OR-09'].missed, 'lookup results are saved correctly');
await button('Exit').click();

// 5. Keystroke coaching follows the drill, on every calculator
await button('Calculator Lab').click();
await button('Next drill').click();
for (const calc of ['casio', 'ti36x', 'hp35s-alg', 'hp35s-rpn']) {
  await page.getByLabel('My Allowed Calculator').selectOption(calc);
  check((await coach()).includes('azimuth = 180 + 40 = 220°'), `${calc}: S 40° W is coached as azimuth 220°`);
}
await shot('keystrokes-latitude');
for (let i = 0; i < 3; i += 1) await button('Next drill').click();
check(/40\.2 ×/.test(await coach()) && !(await coach()).includes('40.12'), 'double proportion is coached with 40.20');

// 6. Algebraic chaining
const display = () => page.getByTestId('calc-display').innerText();
await button('Algebraic').click();
for (const key of ['2', '+', '9', '√x', '+']) await page.locator('.keypad').getByRole('button', { name: key, exact: true }).click();
check((await display()) === '5', '2 + 9 √ + shows the running total 5');
for (const key of ['4', 'ENTER']) await page.locator('.keypad').getByRole('button', { name: key, exact: true }).click();
check((await display()) === '9', '2 + 9 √ + 4 = 9');
await shot('calculator-chaining');
await page.context().close();

// Mobile: the new confidence row fits
const mobile = await newPage({ width: 390, height: 844 });
await mobile.getByRole('button', { name: 'Quick Practice' }).click();
await mobile.getByRole('group', { name: /^Confidence/ }).scrollIntoViewIfNeeded();
const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - innerWidth);
check(overflow <= 0, 'the quiz has no horizontal overflow on mobile');
await mobile.screenshot({ path: `${outDir}/mobile-confidence.png`, fullPage: true });
await mobile.context().close();

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('review fixes QA passed with zero console errors');
