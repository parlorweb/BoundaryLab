// Every screen, both themes, three sizes: overflow, clipped controls, target size, WCAG AA, console errors.
// Needs the built app: npm run build && npm run preview -- --port 4173
// Screenshots go to QA_SHOTS (default qa-artifacts/, which git ignores).
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { answerAny, assert, goTo, launch, missed, startMode } from './qa-helpers.mjs';

const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const shots = process.env.QA_SHOTS || 'qa-artifacts';
mkdirSync(shots, { recursive: true });

const SIZES = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844, hasTouch: true, isMobile: true },
];

const { open, finish } = await launch();
const problems = [];

async function check(page, where, minTarget) {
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
  for (const problem of [...layout, ...violations]) problems.push(`${where}: ${problem}`);
}

for (const size of SIZES) {
  for (const theme of ['light', 'dark']) {
    const page = await open({
      ...size, theme,
      seed: { bl2_settings: { selectedExam: 'or' }, bl2_progress: missed('or', ['UT-309', 'or_dms1']) },
    });
    const minTarget = size.name === 'phone' ? 40 : 32;
    const snap = async (view) => {
      const where = `${view}-${theme}-${size.name}`;
      await check(page, where, minTarget);
      await page.screenshot({ path: `${shots}/${where}.png` });
    };

    await snap('dashboard');
    for (const [label, view] of [
      ['Exam Tracks', 'tracks'], ['Quiz Center', 'quiz-center'], ['Binder & Weak Spots', 'binder'],
      ['Decision Trees', 'trees'], ['Calculator Lab', 'calculator'], ['Settings', 'settings'],
    ]) {
      await goTo(page, label);
      await snap(view);
    }

    await startMode(page, 'Multiple Choice');
    await page.locator('.strike-btn').nth(1).click();
    await page.locator('button.choice').nth(2).click();
    await page.getByRole('button', { name: 'Hint', exact: true }).click();
    await snap('question');
    await page.getByRole('button', { name: 'Calculator', exact: true }).click();
    await snap('question-calculator');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Submit Answer' }).click();
    await snap('review');
    await page.getByRole('button', { name: 'Exit' }).click();

    for (const [mode, view] of [
      ['Guided Step-by-Step', 'guided'], ['Timed Authority Lookup', 'lookup'],
      ['Calculator Speed Drill', 'calc-drill'], ['Mistake Clinic', 'clinic'],
    ]) {
      await startMode(page, mode);
      await snap(view);
      await answerAny(page);
      await page.getByRole('button', { name: 'Submit Answer' }).click();
      await snap(`${view}-review`);
      await page.getByRole('button', { name: 'Exit' }).click();
    }

    if (size.name === 'phone') {
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await snap('menu');
    }
    await page.context().close();
  }
}

{
  const page = await open({ reducedMotion: 'reduce' });
  const moving = await page.evaluate(() => [...document.querySelectorAll('*')].filter((el) => {
    const style = getComputedStyle(el);
    return [style.transitionDuration, style.animationDuration].some((d) => d.split(',').some((v) => parseFloat(v) > 0.01));
  }).length);
  assert(moving === 0, `${moving} elements still animate with reduced motion`);
}

if (problems.length) {
  console.error([...new Set(problems)].join('\n'));
  process.exit(1);
}
await finish('visual QA');
