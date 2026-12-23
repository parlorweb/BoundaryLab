import { chromium } from 'playwright';
import fs from 'node:fs';

const base = 'http://127.0.0.1:4173/';
fs.mkdirSync('/opt/cursor/artifacts', { recursive: true });

const browser = await chromium.launch({ headless: true });
const errors = [];

function attach(page) {
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
}

async function assertHintVisible(page, expected) {
  const panel = page.getByTestId('hint-panel');
  await panel.waitFor({ state: 'visible' });
  const text = (await panel.innerText()).trim();
  if (!text || text === 'Hint') throw new Error('hint panel rendered without question-specific text');
  if (expected && !text.includes(expected)) {
    throw new Error(`hint text mismatch. expected to include "${expected}", got "${text}"`);
  }
  const box = await panel.boundingBox();
  if (!box || box.height < 24 || box.width < 120) throw new Error('hint panel is not visibly sized');
  const visible = await panel.evaluate((el) => {
    const style = getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0;
  });
  if (!visible) throw new Error('hint panel is hidden by CSS');
  return text;
}

async function answerAndNext(page) {
  const choice = page.locator('button.choice').first();
  if (await choice.count()) await choice.click();
  const submit = page.getByRole('button', { name: 'Submit Answer' });
  if (await submit.isEnabled()) await submit.click();
  const next = page.getByRole('button', { name: /Next Question|Finish/ });
  if (await next.count()) await next.click();
}

const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 } });
attach(desktop);
await desktop.goto(base, { waitUntil: 'networkidle' });
await desktop.getByRole('button', { name: 'FS', exact: true }).click();

let foundTraverse = false;
for (let attempt = 0; attempt < 20 && !foundTraverse; attempt += 1) {
  await desktop.getByRole('button', { name: 'Exam Tracks', exact: true }).click();
  await desktop.getByRole('button', { name: /COGO, Traverse & Curves/ }).click();
  await desktop.getByRole('button', { name: 'Hint', exact: true }).waitFor();
  for (let i = 0; i < 8; i += 1) {
    const prompt = await desktop.locator('.prompt').innerText();
    await desktop.getByRole('button', { name: 'Hint', exact: true }).click();
    const hint = await assertHintVisible(desktop);
    if (prompt.includes('Traverse total length 2,750 ft')) {
      foundTraverse = true;
      if (!/precision|LEC|perimeter/i.test(hint)) {
        throw new Error(`traverse hint was not question-specific: ${hint}`);
      }
      await desktop.screenshot({ path: '/opt/cursor/artifacts/hint-desktop.png', fullPage: true });
      break;
    }
    await desktop.getByRole('button', { name: 'Hide Hint' }).click();
    await answerAndNext(desktop);
    if (await desktop.getByRole('button', { name: 'Hint', exact: true }).count() === 0) break;
  }
  if (!foundTraverse && await desktop.getByRole('button', { name: 'Exit' }).count()) {
    await desktop.getByRole('button', { name: 'Exit' }).click();
  }
}

if (!foundTraverse) throw new Error('did not reach the traverse precision-ratio question');

// Guided and lookup modes also need a working hint
await desktop.getByRole('button', { name: 'Exit' }).click();
await desktop.getByRole('button', { name: 'Quiz Center', exact: true }).click();
await desktop.locator('.card', { hasText: 'Guided Step-by-Step' }).getByRole('button', { name: 'Start' }).click();
await desktop.getByRole('button', { name: 'Hint', exact: true }).click();
await assertHintVisible(desktop);

await desktop.getByRole('button', { name: 'Exit' }).click();
await desktop.getByRole('button', { name: 'Oregon', exact: true }).click();
await desktop.getByRole('button', { name: 'Quiz Center', exact: true }).click();
await desktop.locator('.card', { hasText: 'Timed Authority Lookup' }).getByRole('button', { name: 'Start timed' }).click();
await desktop.getByRole('button', { name: 'Hint', exact: true }).click();
await assertHintVisible(desktop);

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
attach(mobile);
await mobile.goto(base, { waitUntil: 'networkidle' });
await mobile.getByRole('button', { name: 'Quick Practice' }).click();
await mobile.getByRole('button', { name: 'Hint', exact: true }).click();
await assertHintVisible(mobile);
await mobile.screenshot({ path: '/opt/cursor/artifacts/hint-mobile.png', fullPage: true });

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('hint QA passed');
