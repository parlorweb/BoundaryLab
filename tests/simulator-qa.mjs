import { chromium } from 'playwright';
import fs from 'node:fs';

const outDir = '/tmp/boundarylab-qa';
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const notes = [];

async function tryCasio() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('https://mathda.com/calculator/en-US', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${outDir}/casio-sim.png`, fullPage: true });
  const body = await page.locator('body').innerText();
  notes.push(`casio page loaded, text length ${body.length}`);
  // Try DMS entry if the degree key is present
  const deg = page.getByRole('button', { name: /°|'|"|DMS|deg/i }).first();
  if (await deg.count()) {
    notes.push('casio simulator exposes a degree/DMS control');
  } else {
    notes.push('casio simulator loaded; DMS key not found by accessible name');
  }
  await page.close();
}

async function tryTi() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const urls = [
    'https://widemath.com/ti-36x-pro-calculator/',
    'https://toea.com/ti-36x-pro-calculator-online',
  ];
  for (const url of urls) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: `${outDir}/ti-sim-${new URL(url).hostname}.png`, fullPage: true });
      const text = await page.locator('body').innerText();
      notes.push(`${url} loaded, text length ${text.length}`);
      if (/DMS|angle|36X/i.test(text)) notes.push(`${url} mentions DMS/angle/36X`);
    } catch (err) {
      notes.push(`${url} failed: ${err.message}`);
    }
  }
  await page.close();
}

await tryCasio();
await tryTi();
await browser.close();
console.log(notes.join('\n'));
