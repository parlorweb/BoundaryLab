import { chromium } from 'playwright';
import fs from 'node:fs';

const outDir = '/tmp/boundarylab-qa';
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const notes = [];

const casio = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
await casio.goto('https://mathda.com/calculator/en-US', { waitUntil: 'networkidle', timeout: 60000 });
await casio.waitForTimeout(1500);

// Prefer an ES PLUS / fx-115 style layout if the chooser is visible
const es = casio.getByText(/300ES PLUS|115|ES PLUS/i).first();
if (await es.count()) {
  await es.click().catch(() => {});
  await casio.waitForTimeout(500);
}

async function clickName(page, name) {
  const btn = page.getByRole('button', { name, exact: true }).first();
  if (await btn.count()) {
    await btn.click();
    return true;
  }
  const loose = page.locator('button', { hasText: name }).first();
  if (await loose.count()) {
    await loose.click();
    return true;
  }
  return false;
}

// DMS: 47 °'" 15 °'" 30 °'" =
for (const key of ['4', '7']) await clickName(casio, key);
const dmsClicked = await clickName(casio, "° ' \"") || await clickName(casio, '°\'"') || await casio.locator('button').filter({ hasText: '°' }).first().click().then(() => true).catch(() => false);
for (const key of ['1', '5']) await clickName(casio, key);
await casio.locator('button').filter({ hasText: '°' }).first().click().catch(() => {});
for (const key of ['3', '0']) await clickName(casio, key);
await casio.locator('button').filter({ hasText: '°' }).first().click().catch(() => {});
await clickName(casio, '=');
await casio.waitForTimeout(400);
await casio.screenshot({ path: `${outDir}/casio-dms-entered.png` });
// toggle to decimal
await casio.locator('button').filter({ hasText: '°' }).first().click().catch(() => {});
await casio.waitForTimeout(400);
await casio.screenshot({ path: `${outDir}/casio-dms-decimal.png` });
const casioText = await casio.locator('body').innerText();
notes.push(`casio dms key found: ${Boolean(dmsClicked)}`);
notes.push(`casio screen mentions 47.258: ${casioText.includes('47.258') || casioText.includes('47.2583')}`);
notes.push(`casio body snippet: ${casioText.replace(/\s+/g, ' ').slice(0, 400)}`);

// Pol(340, -220) math convention check is less important than confirming keys exist
const pol = await clickName(casio, 'Pol') || await casio.getByText('Pol').count();
const rec = await clickName(casio, 'Rec') || await casio.getByText('Rec').count();
notes.push(`casio Pol control: ${Boolean(pol)}; Rec control: ${Boolean(rec)}`);
await casio.close();

const ti = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
await ti.goto('https://toea.com/ti-36x-pro-calculator-online', { waitUntil: 'networkidle', timeout: 60000 });
await ti.waitForTimeout(1500);
await ti.screenshot({ path: `${outDir}/ti-toea.png`, fullPage: true });
const tiText = await ti.locator('body').innerText();
notes.push(`ti page length ${tiText.length}`);
notes.push(`ti has DMS: ${/DMS/i.test(tiText)}`);
notes.push(`ti has angle: ${/angle/i.test(tiText)}`);

// Try a simple TI DMS sequence if buttons exist
const tiButtons = await ti.locator('button').allTextContents();
notes.push(`ti button count ${tiButtons.length}`);
notes.push(`ti buttons sample: ${tiButtons.slice(0, 40).join(' | ')}`);
await ti.close();

await browser.close();
console.log(notes.join('\n'));
