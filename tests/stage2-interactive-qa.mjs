// Stage 2 interactive QA. Needs the built app: npm run build && npm run preview -- --port 4173
// Clicks every major control on desktop and phone, in both Fieldbook themes.
import { mkdirSync } from 'node:fs';
import { answerAny, assert, goTo, launch, missed, MODES, startMode } from './qa-helpers.mjs';

const shots = process.env.QA_SHOTS || '/opt/cursor/artifacts';
mkdirSync(shots, { recursive: true });

const SIZES = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 390, height: 844, hasTouch: true, isMobile: true },
];
const NAV = [
  ['Dashboard', 'Welcome back'],
  ['Exam Tracks', 'Exam tracks'],
  ['Quiz Center', 'Quiz center'],
  ['Binder & Weak Spots', 'Binder and weak spots'],
  ['Decision Trees', 'Decision trees'],
  ['Calculator Lab', 'Calculator lab'],
  ['Settings', 'Settings'],
];
const PHONE_TABS = [
  ['Home', 'Welcome back'],
  ['Quiz', 'Quiz center'],
  ['Trees', 'Decision trees'],
  ['Calc', 'Calculator lab'],
  ['Binder', 'Binder and weak spots'],
];

const { open, finish } = await launch();
const findings = [];

function note(message) {
  findings.push(message);
  console.log(`note - ${message}`);
}

async function overflow(page, where) {
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert(wide <= 0, `${where}: horizontal overflow of ${wide}px`);
}

async function shot(page, name) {
  await page.screenshot({ path: `${shots}/${name}.png`, fullPage: true });
}

async function setTheme(page, theme) {
  const current = await page.evaluate(() => document.documentElement.dataset.theme);
  if (current === theme) return;
  const label = theme === 'dark' ? 'Switch to dark mode' : 'Switch to light mode';
  await page.getByRole('button', { name: label }).click();
  await page.waitForFunction((want) => document.documentElement.dataset.theme === want, theme);
}

async function exerciseQuiz(page, mode, where) {
  await startMode(page, mode);
  await overflow(page, `${where} ${mode} start`);

  if (mode === 'Guided Step-by-Step') {
    const unlock = page.getByRole('button', { name: 'Unlock next step' });
    assert(await unlock.count(), `${where} ${mode}: missing unlock`);
    const first = await page.locator('.guided').innerText();
    assert(!/Think OSBEELS|Sanity-check units|Think of the acronym/i.test(first), `${where}: generic guided filler still visible`);
    await unlock.click();
    const step = (await page.locator('.guided li').first().innerText()).trim();
    assert(step.length > 8, `${where} ${mode}: empty guided step`);
    assert(!/^Think /i.test(step), `${where} ${mode}: generic Think step: ${step}`);
  }

  await page.getByRole('button', { name: 'Hint', exact: true }).click();
  const hint = page.getByTestId('hint-panel');
  await hint.waitFor({ state: 'visible' });
  const hintText = (await hint.innerText()).replace(/^Hint\s*/, '').trim();
  assert(hintText.length > 8, `${where} ${mode}: hint text missing`);
  await page.getByRole('button', { name: 'Hide Hint' }).click();
  assert((await page.getByTestId('hint-panel').count()) === 0, `${where} ${mode}: hint did not hide`);

  const strike = page.getByRole('button', { name: 'Strike through choice B' });
  if (await strike.count()) {
    const choice = page.locator('button.choice').nth(1);
    await strike.click();
    assert((await strike.getAttribute('aria-pressed')) === 'true', `${where} ${mode}: strike did not press`);
    assert((await choice.getAttribute('aria-pressed')) === 'false', `${where} ${mode}: strike selected the answer`);
    assert(await page.getByRole('button', { name: 'Submit Answer' }).isDisabled(), `${where} ${mode}: strike enabled submit`);
    await strike.click();
    assert((await strike.getAttribute('aria-pressed')) === 'false', `${where} ${mode}: unstrike failed`);
  }

  const ratings = page.getByRole('group', { name: /^Confidence/ });
  await ratings.getByRole('button', { name: '5' }).click();
  assert((await ratings.locator('[aria-pressed="true"]').innerText()) === '5', `${where} ${mode}: confidence 5 not set`);

  if (mode === 'Timed Authority Lookup') {
    await page.getByRole('button', { name: /ORS 368/ }).click();
    await page.getByRole('button', { name: 'Submit Answer' }).click();
    const verdict = await page.locator('.verdict h2').innerText();
    assert(verdict === 'Correct.' || verdict === 'Not quite.', `${where} lookup: no verdict`);
    if (verdict === 'Not quite.') {
      assert(await page.locator('.choice-row.correct').count(), `${where} lookup: miss did not mark the expected authority`);
    }
  } else {
    await answerAny(page);
    await page.getByRole('button', { name: 'Submit Answer' }).click();
  }

  await page.locator('.verdict h2').waitFor();
  const verdict = await page.locator('.verdict h2').innerText();
  assert(verdict === 'Correct.' || verdict === 'Not quite.', `${where} ${mode}: verdict wording`);
  assert((await page.locator('.verdict svg').count()) > 0, `${where} ${mode}: verdict icon missing`);
  assert((await page.getByRole('heading', { name: 'Step-by-step' }).count()) === 1, `${where} ${mode}: review steps missing`);
  const review = await page.locator('.review').innerText();
  assert(!/Think OSBEELS rules chapter|Sanity-check units, quadrant/i.test(review), `${where} ${mode}: generic review filler`);
  assert(/Confidence recorded:\s*5/.test(review), `${where} ${mode}: confidence not recorded`);

  const fill = page.getByLabel('Answer', { exact: true });
  if (await fill.count()) {
    assert(await fill.evaluate((el) => el.readOnly), `${where} ${mode}: fill-in stayed editable after submit`);
    assert(!(await fill.isEditable()), `${where} ${mode}: fill-in still reports editable after submit`);
  }

  const next = page.getByRole('button', { name: 'Next Question' });
  if (await next.count()) {
    await next.click();
    assert((await page.getByTestId('hint-panel').count()) === 0, `${where} ${mode}: hint leaked`);
    const reset = page.getByRole('group', { name: /^Confidence/ });
    assert((await reset.locator('[aria-pressed="true"]').innerText()) === '3', `${where} ${mode}: confidence did not reset to 3`);
  }
  await page.getByRole('button', { name: 'Exit' }).click();
}

async function exerciseCalculator(page, where) {
  await goTo(page, 'Calculator Lab');
  const display = () => page.getByTestId('calc-display').innerText();
  const keys = async (...names) => {
    for (const name of names) await page.locator('.keypad').getByRole('button', { name, exact: true }).click();
  };

  await page.getByRole('button', { name: 'Algebraic', exact: true }).click();
  await keys('2', '+', '9', '√x', '+');
  assert((await display()) === '5', `${where}: unary chain gave ${await display()}`);
  await keys('4', 'ENTER');
  assert((await display()) === '9', `${where}: 2+9√+4 gave ${await display()}`);

  await keys('C', '4', '7', '.', '1', '5', '3', '0', 'DMS→DD');
  assert(Math.abs(Number(await display()) - 47.258333) < 0.0001, `${where}: DMS→DD gave ${await display()}`);
  await keys('DD→DMS');
  assert(/47/.test(await display()), `${where}: DD→DMS gave ${await display()}`);

  await keys('C', '9', '÷', '0', 'ENTER');
  assert((await display()) === 'Error', `${where}: divide by zero`);
  await keys('C');
  assert((await display()) !== 'NaN' && (await display()) !== 'Error', `${where}: clear after error`);

  await page.getByRole('button', { name: 'RPN', exact: true }).click();
  await keys('3', 'ENTER', '8', '×');
  assert((await display()) === '24', `${where}: RPN multiply gave ${await display()}`);
  await keys('STO', 'C', 'RCL');
  assert((await display()) === '24', `${where}: STO/RCL`);
  await keys('C', '9', 'ENTER', '4', 'x↔y');
  assert((await display()) === '9', `${where}: x↔y`);
  await keys('sin');
  assert(Number.isFinite(Number(await display())), `${where}: sin produced ${await display()}`);
  await keys('C', '1', '6', '√x');
  assert((await display()) === '4', `${where}: sqrt`);
  await keys('+/-');
  assert((await display()) === '-4', `${where}: +/-`);

  await page.getByRole('button', { name: 'Rec', exact: true }).click();
  await page.locator('.outcome', { hasText: '191.511' }).waitFor();
  await page.getByRole('button', { name: 'Pol', exact: true }).click();
  await page.locator('.outcome', { hasText: '404.969' }).waitFor();

  await page.getByLabel('Drill answer').fill('47.258333');
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await page.locator('.drill-result.right').waitFor();
  await page.getByRole('button', { name: 'Next drill' }).click();
  await page.getByLabel('Drill answer').fill('0');
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await page.locator('.drill-result.wrong').waitFor();

  for (const id of ['hp35s-rpn', 'hp35s-alg', 'casio', 'ti36x']) {
    await goTo(page, 'Settings');
    await page.getByLabel('Calculator used for keystrokes').selectOption(id);
    await goTo(page, 'Calculator Lab');
    const coach = await page.locator('.keystrokes').innerText();
    assert(coach.length > 8, `${where}: empty keystroke coach for ${id}`);
    assert(!/NaN|undefined/.test(coach), `${where}: coach NaN for ${id}`);
  }
  await overflow(page, `${where} calculator`);
}

async function exerciseRest(page, where, size) {
  await goTo(page, 'Dashboard');
  await page.getByRole('button', { name: 'Quick Practice' }).click();
  await page.getByRole('button', { name: 'Exit' }).click();
  await page.getByRole('button', { name: /Mistake Clinic/ }).first().click();
  await page.getByRole('button', { name: 'Exit' }).click();
  await page.getByRole('button', { name: 'Guided walkthroughs' }).click();
  await page.getByRole('button', { name: 'Unlock next step' }).click();
  await page.getByRole('button', { name: 'Exit' }).click();
  await page.getByRole('button', { name: 'Decision trees', exact: true }).click();
  await page.getByRole('heading', { name: 'Decision trees' }).waitFor();
  await goTo(page, 'Dashboard');
  await page.getByRole('button', { name: 'Calculator lab', exact: true }).click();
  await page.getByRole('heading', { name: 'Calculator lab' }).waitFor();

  await goTo(page, 'Exam Tracks');
  for (const track of ['FS', 'PS', 'Oregon']) {
    await page.getByRole('button', { name: track, exact: true }).click();
  }
  await page.getByRole('button', { name: 'Oregon', exact: true }).click();
  await page.getByRole('button', { name: 'Practice Oregon PLS' }).click();
  await page.getByRole('button', { name: 'Exit' }).click();
  await goTo(page, 'Exam Tracks');
  await page.getByRole('button', { name: /Item 1: PLSS/ }).click();
  await page.locator('.prompt').waitFor();
  await page.getByRole('button', { name: 'Exit' }).click();
  await goTo(page, 'Exam Tracks');
  await page.getByRole('button', { name: 'Timed mock' }).first().click();
  await page.getByRole('timer').waitFor();
  await page.getByRole('button', { name: 'Flag', exact: true }).click();
  await page.getByRole('button', { name: 'Exit' }).click();

  await goTo(page, 'Decision Trees');
  const trees = page.locator('.tree-list button');
  const treeCount = await trees.count();
  assert(treeCount > 0, `${where}: no decision trees`);
  for (let i = 0; i < treeCount; i += 1) {
    await trees.nth(i).click();
    const yes = page.getByRole('button', { name: 'Yes', exact: true });
    const no = page.getByRole('button', { name: 'No', exact: true });
    if (await no.count()) await no.click();
    else if (await yes.count()) await yes.click();
    const restart = page.getByRole('button', { name: 'Restart' });
    if (await restart.isEnabled()) await restart.click();
  }

  await goTo(page, 'Binder & Weak Spots');
  const summaries = page.locator('.shelves summary');
  const shelfCount = await summaries.count();
  assert(shelfCount > 0, `${where}: reference shelf empty`);
  for (let i = 0; i < shelfCount; i += 1) {
    await summaries.nth(i).click();
  }
  const links = page.locator('.shelves a');
  assert((await links.count()) > 0, `${where}: reference shelf has no links`);
  await page.getByLabel(/Binder for /).first().fill('QA binder');
  await page.getByLabel(/Tab for /).first().fill('Tab QA');
  await overflow(page, `${where} binder`);

  await goTo(page, 'Settings');
  await page.getByLabel('Display name').fill('Tony');
  await page.getByRole('group', { name: 'Theme' }).getByRole('button', { name: 'Dark' }).click();
  assert((await page.evaluate(() => document.documentElement.dataset.theme)) === 'dark', `${where}: settings dark`);
  await page.getByRole('group', { name: 'Theme' }).getByRole('button', { name: 'Light' }).click();
  assert((await page.evaluate(() => document.documentElement.dataset.theme)) === 'light', `${where}: settings light`);
  await page.getByRole('group', { name: 'Theme' }).getByRole('button', { name: 'Match device' }).click();
  await overflow(page, `${where} settings`);

  if (size.name === 'phone') {
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.locator('.sidebar.open').waitFor();
    await overflow(page, `${where} drawer`);
    await page.getByRole('button', { name: 'Close menu' }).click();
    for (const [tab, heading] of PHONE_TABS) {
      await page.locator('.mobile-nav').getByRole('button', { name: tab, exact: true }).click();
      await page.getByRole('heading', { name: heading }).waitFor();
      await overflow(page, `${where} tab ${tab}`);
    }
  }
}

// Theme persistence and Match device, both sizes.
for (const size of SIZES) {
  const page = await open({ ...size, theme: 'light' });
  await setTheme(page, 'dark');
  await setTheme(page, 'light');
  await setTheme(page, 'dark');
  await page.addInitScript(() => {
    window.__themes = [];
    new MutationObserver(() => {
      if (document.body) window.__themes.push(document.documentElement.dataset.theme);
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-theme'] });
  });
  await page.reload({ waitUntil: 'networkidle' });
  const seen = await page.evaluate(() => [...new Set(window.__themes || [])]);
  assert(seen.length <= 1, `${size.name}: reload flashed themes ${seen}`);
  assert((await page.evaluate(() => document.documentElement.dataset.theme)) === 'dark', `${size.name}: dark did not persist`);
  await goTo(page, 'Settings');
  await page.getByRole('button', { name: 'Match device' }).click();
  assert((await page.evaluate(() => localStorage.getItem('bl2_theme'))) === null, `${size.name}: Match device left a saved theme`);
  await page.context().close();
}

for (const size of SIZES) {
  for (const theme of ['light', 'dark']) {
    const where = `${size.name}-${theme}`;
    const page = await open({
      ...size,
      theme,
      seed: {
        bl2_theme: theme,
        bl2_settings: { selectedExam: 'or', displayName: 'Tony' },
        bl2_progress: missed('or', ['UT-309', 'OR3-013', 'q4']),
      },
    });
    await setTheme(page, theme);

    for (const [label, heading] of NAV) {
      await goTo(page, label);
      await page.getByRole('heading', { name: heading }).waitFor();
      await overflow(page, `${where} ${label}`);
    }
    await shot(page, `stage2-${where}-settings`);

    await goTo(page, 'Dashboard');
    await shot(page, `stage2-${where}-dashboard`);
    await exerciseRest(page, where, size);
    await page.getByRole('button', { name: 'Oregon', exact: true }).click();

    for (const mode of MODES) {
      await exerciseQuiz(page, mode, where);
    }

    // Fill-in lock, reached through Mistake Clinic with a seeded miss.
    await startMode(page, 'Mistake Clinic');
    let hops = 0;
    while (!(await page.getByLabel('Answer', { exact: true }).count()) && hops < 8) {
      await answerAny(page);
      await page.getByRole('button', { name: 'Submit Answer' }).click();
      const next = page.getByRole('button', { name: /Next Question|Finish/ });
      if (!(await next.count()) || (await next.innerText()).includes('Finish')) break;
      await next.click();
      hops += 1;
    }
    if (await page.getByLabel('Answer', { exact: true }).count()) {
      await page.getByLabel('Answer', { exact: true }).fill('closed');
      await page.getByRole('group', { name: /^Confidence/ }).getByRole('button', { name: '2' }).click();
      await page.getByRole('button', { name: 'Submit Answer' }).click();
      assert(await page.getByLabel('Answer', { exact: true }).evaluate((el) => el.readOnly), `${where}: fill-in not locked`);
      await shot(page, `stage2-${where}-fill-locked`);
    } else {
      note(`${where}: fill-in question was not reached in Mistake Clinic`);
    }
    await page.getByRole('button', { name: 'Exit' }).click();

    // Lookup miss display with a known wrong chapter.
    await startMode(page, 'Timed Authority Lookup');
    await page.getByRole('button', { name: /ORS 368/ }).click();
    await page.getByRole('button', { name: 'Submit Answer' }).click();
    if ((await page.locator('.verdict h2').innerText()) === 'Not quite.') {
      assert((await page.locator('.choice-row.wrong').count()) === 1, `${where}: lookup miss row`);
      assert((await page.locator('.choice-row.correct').count()) === 1, `${where}: lookup expected authority`);
      await shot(page, `stage2-${where}-lookup-miss`);
    }
    await page.getByRole('button', { name: 'Exit' }).click();

    // Choice shuffle: across a mock, the keyed answer is not stuck on A.
    await startMode(page, 'Full Timed Mock Exam');
    const keyedLetters = [];
    for (let i = 0; i < 8; i += 1) {
      const rows = page.locator('.choice-row');
      if (await rows.count()) {
        await rows.first().locator('button.choice').click();
        await page.getByRole('button', { name: 'Submit Answer' }).click();
        const letter = await page.locator('.choice-row.correct .letter').first().innerText();
        keyedLetters.push(letter.trim());
        const next = page.getByRole('button', { name: 'Next Question' });
        if (!(await next.count())) break;
        await next.click();
      } else {
        break;
      }
    }
    if (keyedLetters.length >= 4) {
      assert(new Set(keyedLetters).size > 1, `${where}: keyed answers stayed on one letter: ${keyedLetters.join(',')}`);
    }
    await shot(page, `stage2-${where}-quiz`);
    await page.getByRole('button', { name: 'Exit' }).click();

    await exerciseCalculator(page, where);
    await shot(page, `stage2-${where}-calculator`);

    if (size.name === 'phone') await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.locator('.sidebar').getByLabel('My Allowed Calculator').selectOption('casio');
    if (size.name === 'phone') await page.getByRole('button', { name: 'Close menu' }).click();

    await page.context().close();
  }
}

if (findings.length) console.log(findings.join('\n'));
await finish('stage 2 interactive QA');
