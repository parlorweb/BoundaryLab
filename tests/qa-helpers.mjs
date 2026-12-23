import { createRequire } from 'node:module';
import { chromium } from 'playwright';

const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

export const base = process.env.QA_BASE || 'http://127.0.0.1:4173/';

export function assert(condition, message) {
  if (!condition) throw new Error(message);
}

/** `allow` matches console errors a check causes on purpose, such as a refused password. */
export async function launch({ allow } = {}) {
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  /** `seed` fills localStorage once, before the app boots. */
  async function open({ width = 1440, height = 900, theme = 'light', seed = {}, url = base, prepare, ...options } = {}) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, ...options });
    await context.addInitScript((entries) => {
      if (sessionStorage.getItem('qa-seeded')) return;
      sessionStorage.setItem('qa-seeded', '1');
      for (const [key, value] of Object.entries(entries)) {
        localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
      }
    }, seed);
    await prepare?.(context);
    const page = await context.newPage();
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && !allow?.test(msg.text())) errors.push(`console: ${msg.text()}`);
    });
    await page.goto(url, { waitUntil: 'networkidle' });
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

/** Overflow, clipped or small controls, and WCAG AA on whatever is on screen. Returns what is wrong. */
export async function inspect(page, minTarget) {
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
  const layout = await page.evaluate((min) => {
    const found = [];
    const wide = document.documentElement.scrollWidth;
    if (wide > window.innerWidth) found.push(`page is ${wide}px wide in a ${window.innerWidth}px window`);
    const name = (el) => (el.getAttribute('aria-label') || el.textContent || el.id).trim().slice(0, 40);
    for (const el of document.querySelectorAll('button, select, input, summary')) {
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || el.closest('[inert]')) continue;
      const box = el.getBoundingClientRect();
      if (box.left < -1 || box.right > window.innerWidth + 1) found.push(`"${name(el)}" runs off the side`);
      if (el.scrollWidth > el.clientWidth + 1 && el.tagName === 'BUTTON') found.push(`"${name(el)}" clips its label`);
      if (box.height < min || box.width < Math.min(min, 28)) found.push(`"${name(el)}" is ${Math.round(box.width)}x${Math.round(box.height)}`);
    }
    if (document.querySelectorAll('h1').length !== 1) found.push(`${document.querySelectorAll('h1').length} h1 elements`);
    return found;
  }, minTarget);
  await page.addScriptTag({ path: axePath });
  // From the top, so controls scrolled half under the sticky bar are not reported as small targets.
  const violations = await page.evaluate(async () => {
    const y = window.scrollY;
    window.scrollTo(0, 0);
    const run = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] });
    window.scrollTo(0, y);
    return run.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => `${n.target.join(' ')} ${n.any[0]?.message ?? ''}`).join(' | ')}`);
  });
  return [...layout, ...violations];
}

/** Progress records that put exactly these questions in the Mistake Clinic, so a run can target them. */
export function missed(examId, ids) {
  const at = new Date(Date.now() - 86_400_000).toISOString();
  return Object.fromEntries(ids.map((questionId) => [`${examId}:${questionId}`, {
    questionId, examId, attempts: 3, correct: 1, confidence: 3, ease: 2.5, intervalDays: 1,
    repetitions: 0, dueAt: at, lastQuality: 2, lastSeenAt: at, missed: true,
  }]));
}

/** On a phone the sidebar is a drawer. Does nothing when it is already open. */
export async function showSidebar(page) {
  if (!(await page.locator('.sidebar').isVisible())) await page.getByRole('button', { name: 'Menu', exact: true }).click();
}

export async function goTo(page, label) {
  await showSidebar(page);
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
