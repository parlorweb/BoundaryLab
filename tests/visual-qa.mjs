// Every screen, both themes, three sizes: overflow, clipped controls, target size, WCAG AA, console errors.
// Needs the built app: npm run build && npm run preview -- --port 4173
// Screenshots go to QA_SHOTS (default qa-artifacts/, which git ignores).
import { mkdirSync } from 'node:fs';
import { answerAny, assert, goTo, inspect, launch, missed, startMode } from './qa-helpers.mjs';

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
  for (const problem of await inspect(page, minTarget)) problems.push(`${where}: ${problem}`);
}

for (const size of SIZES) {
  for (const theme of ['light', 'dark']) {
    const page = await open({
      ...size, theme,
      seed: { bl2_settings: { selectedExam: 'or' }, bl2_progress: missed('or', ['UT-309', 'PD-02']) },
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
      ['Calculator Lab', 'calculator'], ['Settings', 'settings'],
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

    // Oregon topics have the longest names, so the buttons beside them wrap first. They must not crowd the line above.
    await page.getByRole('button', { name: 'Oregon', exact: true }).click();
    await goTo(page, 'Dashboard');
    await page.getByRole('button', { name: 'Quick Practice' }).click();
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await snap('question-long-topic');
    const crowded = await page.locator('.question-meta').evaluate((meta) => {
      const boxes = [...meta.children].map((el) => el.getBoundingClientRect());
      return boxes.some((a, i) => boxes.slice(i + 1).some((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom));
    });
    assert(!crowded, `question tools overlap the topic line in ${theme} ${size.name}`);
    await page.getByRole('button', { name: 'Saved', exact: true }).click();
    await page.getByRole('button', { name: 'Exit' }).click();

    // Save two questions, flag one, finish the set, then look at every place they turn up.
    await page.getByRole('button', { name: 'FS', exact: true }).click();
    await goTo(page, 'Dashboard');
    await page.getByRole('button', { name: 'Quick Practice' }).click();
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.getByRole('button', { name: 'Flag issue' }).click();
    await snap('flag-dialog');
    await page.getByRole('dialog').getByRole('button', { name: 'Flag issue' }).click();
    await page.getByText('Choose what is wrong.').waitFor();
    await snap('flag-dialog-error');
    await page.getByLabel('What is wrong?').selectOption('outdated');
    await page.getByLabel('Note (optional)').fill('The 2025 edition renumbered this section. Check the citation before the next exam window.');
    await page.getByRole('dialog').getByRole('button', { name: 'Flag issue' }).click();
    assert(await page.evaluate(() => document.activeElement.textContent.includes('Issue flagged')), 'focus should return to the flag button');
    await snap('question-saved-flagged');
    for (let i = 0; i < 5; i += 1) {
      await answerAny(page);
      await page.getByRole('button', { name: 'Submit Answer' }).click();
      await page.getByRole('button', { name: /Next Question|Finish/ }).click();
    }
    await page.getByRole('heading', { name: 'Session complete' }).waitFor();
    await page.getByRole('button', { name: /^Save: question/ }).first().click();
    await snap('summary');
    await page.getByRole('button', { name: 'Back to dashboard' }).click();
    await page.getByRole('heading', { name: 'Session history' }).scrollIntoViewIfNeeded();
    await snap('dashboard-history');
    await goTo(page, 'Quiz Center');
    await page.getByRole('button', { name: 'Drill Saved Questions (2)' }).scrollIntoViewIfNeeded();
    await snap('saved-questions');
    await goTo(page, 'Settings');
    await page.getByRole('button', { name: 'Copy report' }).scrollIntoViewIfNeeded();
    await snap('flagged-questions');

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
