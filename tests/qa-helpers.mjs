import { chromium } from 'playwright';

export const base = process.env.QA_BASE || 'http://127.0.0.1:4173/';

export function assert(condition, message) {
  if (!condition) throw new Error(message);
}

export async function launch() {
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  /** `seed` fills localStorage once, before the app boots. */
  async function open({ width = 1440, height = 900, theme = 'light', seed = {}, ...options } = {}) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, ...options });
    await context.addInitScript((entries) => {
      if (sessionStorage.getItem('qa-seeded')) return;
      sessionStorage.setItem('qa-seeded', '1');
      for (const [key, value] of Object.entries(entries)) {
        localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
      }
    }, seed);
    const page = await context.newPage();
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
    });
    await page.goto(base, { waitUntil: 'networkidle' });
    return page;
  }

  async function finish(name) {
    await browser.close();
    if (errors.length) {
      console.error(errors.join('\n'));
      process.exit(1);
    }
    console.log(`${name} passed`);
  }

  return { open, finish };
}

/** Progress records that put exactly these questions in the Mistake Clinic, so a run can target them. */
export function missed(examId, ids) {
  const at = new Date(Date.now() - 86_400_000).toISOString();
  return Object.fromEntries(ids.map((questionId) => [`${examId}:${questionId}`, {
    questionId, examId, attempts: 3, correct: 1, confidence: 3, ease: 2.5, intervalDays: 1,
    repetitions: 0, dueAt: at, lastQuality: 2, lastSeenAt: at, missed: true,
  }]));
}

export async function goTo(page, label) {
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  if (await menu.isVisible()) await menu.click();
  await page.locator('.sidebar').getByRole('button', { name: label, exact: true }).click();
}

export async function startMode(page, label) {
  await goTo(page, 'Quiz Center');
  await page.locator('.mode-row', { hasText: label }).getByRole('button', { name: /^Start/ }).click();
  await page.getByRole('button', { name: 'Submit Answer' }).waitFor();
}

export async function answerAny(page) {
  const choice = page.locator('button.choice').first();
  if (await choice.count()) await choice.click();
  else await page.getByLabel('Answer').fill('test');
}

export const MODES = [
  'Multiple Choice',
  'Guided Step-by-Step',
  '15-minute Focused Set',
  'Timed Authority Lookup',
  'Full Timed Mock Exam',
  'Trap Spotter',
  'Calculator Speed Drill',
  'Mistake Clinic',
];
