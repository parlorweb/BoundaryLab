// Behaviour in a real browser. Needs the built app: npm run build && npm run preview -- --port 4173
import { answerAny, assert, base, goTo, launch, missed, MODES, startMode } from './qa-helpers.mjs';

const { open, finish } = await launch();
const themeOf = (page) => page.evaluate(() => document.documentElement.dataset.theme);
const stored = (page, key) => page.evaluate((k) => localStorage.getItem(k), key);

// ---- Theme: first visit follows the device, a choice persists, and nothing flashes on reload.
{
  const light = await open({ theme: 'light' });
  assert((await themeOf(light)) === 'light', 'first visit on a light device should be light');
  assert((await stored(light, 'bl2_theme')) === null, 'following the device should not save a choice');
  await light.emulateMedia({ colorScheme: 'dark' });
  await light.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await light.emulateMedia({ colorScheme: 'light' });

  await light.getByRole('button', { name: 'Switch to dark mode' }).click();
  assert((await themeOf(light)) === 'dark', 'toggle should switch to dark');
  await light.addInitScript(() => {
    window.__themes = [];
    new MutationObserver(() => {
      if (document.body) window.__themes.push(document.documentElement.dataset.theme);
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-theme'] });
  });
  await light.reload({ waitUntil: 'networkidle' });
  const seen = await light.evaluate(() => [...new Set(window.__themes)]);
  assert(seen.length === 1 && seen[0] === 'dark', `reload flashed another theme: ${seen}`);
  assert((await light.locator('meta[name="theme-color"]').getAttribute('content')) === '#111210', 'theme-color should follow');

  await goTo(light, 'Settings');
  await light.getByRole('button', { name: 'Match device' }).click();
  assert((await themeOf(light)) === 'light', 'match device should drop the saved choice');

  const dark = await open({ theme: 'dark' });
  assert((await themeOf(dark)) === 'dark', 'first visit on a dark device should be dark');

  const oldDefault = await open({ theme: 'light', seed: { bl2_settings: { dark: true, displayName: 'Tony' } } });
  assert((await themeOf(oldDefault)) === 'light', 'the old saved default is not a choice');
  await oldDefault.getByRole('heading', { name: 'Welcome back, Tony' }).waitFor();
  const oldChoice = await open({ theme: 'dark', seed: { bl2_settings: { dark: false } } });
  assert((await themeOf(oldChoice)) === 'light', 'an old explicit light choice should carry over');
}

const page = await open();

// ---- Strike-out: rules out without selecting, restores, and reports its state.
await page.getByRole('button', { name: 'Quick Practice' }).click();
{
  const strike = page.getByRole('button', { name: 'Strike through choice B' });
  const choice = page.locator('button.choice').nth(1);
  assert((await strike.getAttribute('aria-pressed')) === 'false', 'strike should start unpressed');
  await strike.click();
  assert((await strike.getAttribute('aria-pressed')) === 'true', 'strike should report pressed');
  assert((await choice.getAttribute('aria-pressed')) === 'false', 'striking must not select');
  assert(await page.getByRole('button', { name: 'Submit Answer' }).isDisabled(), 'striking must not enable submit');
  const line = await choice.locator('.choice-text').evaluate((el) => getComputedStyle(el).textDecorationLine);
  assert(line === 'line-through', 'struck text should carry a line');
  await strike.click();
  assert((await strike.getAttribute('aria-pressed')) === 'false', 'second click should restore');

  const row = await page.locator('.choice-row').nth(1).boundingBox();
  const box = await strike.boundingBox();
  assert(box.x + box.width >= row.x + row.width - 4, 'strike should sit at the right edge of its row');
}

// ---- Flag, submit, progress, persistence.
await page.getByRole('button', { name: 'Flag', exact: true }).click();
await page.getByRole('button', { name: 'Flagged' }).waitFor();
assert((await page.locator('.scale-bar .flagged').count()) === 1, 'scale bar should mark the flag');
await page.locator('button.choice').first().click();
await page.getByRole('button', { name: 'Submit Answer' }).click();
await page.getByRole('heading', { name: 'Governing rule' }).waitFor();
assert((await page.locator('.choice-row.correct').count()) === 1, 'the keyed answer should be marked');
await page.getByRole('button', { name: 'Next Question' }).click();
assert((await page.locator('.quiz-count').innerText()).includes('2 / 5'), 'should advance to question 2');
await page.getByRole('button', { name: 'Exit' }).click();
{
  const before = await stored(page, 'bl2_progress');
  assert(before && before !== '{}', 'progress was not saved');
  await page.reload({ waitUntil: 'networkidle' });
  assert((await stored(page, 'bl2_progress')) === before, 'progress changed after a reload');
}

// ---- Every mode starts, takes an answer, and gives a verdict that matches what was recorded.
for (const label of MODES) {
  await startMode(page, label);
  assert((await page.locator('.strike-btn').count()) > 0 || (await page.getByLabel('Answer').count()) > 0, `${label}: no strike-outs`);
  if (label === 'Guided Step-by-Step') {
    await page.getByRole('button', { name: 'Unlock next step' }).click();
    assert((await page.locator('.guided li').count()) === 1, 'guided mode should reveal one step');
  }
  const timed = /Timed/.test(label);
  assert((await page.getByRole('timer').count()) === (timed ? 1 : 0), `${label}: timer state`);
  await page.evaluate(() => localStorage.setItem('bl2_progress', '{}'));
  await answerAny(page);
  await page.getByRole('button', { name: 'Submit Answer' }).click();
  const heading = await page.locator('.verdict h2').innerText();
  const [record] = Object.values(JSON.parse(await stored(page, 'bl2_progress')));
  assert((heading === 'Correct.') === (record.correct === 1), `${label}: verdict "${heading}" disagrees with the saved result`);
  assert((await page.locator('.choice-row.correct').count()) > 0 || (await page.getByLabel('Answer').count()) > 0, `${label}: no correct answer shown`);
  await page.getByRole('button', { name: 'Exit' }).click();
}

// ---- Fill-in and select-all questions, reached through the Mistake Clinic.
{
  const clinic = await open({ seed: { bl2_settings: { selectedExam: 'or' }, bl2_progress: missed('or', ['UT-309']) } });
  await startMode(clinic, 'Mistake Clinic');
  await clinic.getByText('Select every answer that applies.').waitFor();
  await clinic.locator('button.choice').nth(0).click();
  await clinic.locator('button.choice').nth(1).click();
  assert((await clinic.locator('.choice-row.selected').count()) === 2, 'select-all should keep both answers');
}

// ---- Progress for a question no longer in the bank is not listed or counted.
{
  const stale = await open({ seed: { bl2_settings: { selectedExam: 'or' }, bl2_progress: missed('or', ['UT-309', 'retired-1']) } });
  await stale.getByRole('button', { name: 'Review due items (1)' }).waitFor();
  assert(!(await stale.locator('main').innerText()).includes('retired-1'), 'dashboard shows a raw question id');
  await goTo(stale, 'Binder & Weak Spots');
  assert(!(await stale.locator('main').innerText()).includes('retired-1'), 'binder shows a raw question id');
}

// ---- Exam tracks start the track you press, whatever was selected before.
await page.getByRole('button', { name: 'Oregon', exact: true }).click();
await goTo(page, 'Exam Tracks');
await page.getByRole('button', { name: /COGO, Traverse & Curves/ }).click();
assert((await page.locator('.question-meta').innerText()).includes('COGO'), 'topic practice should open that topic');
assert((await page.getByRole('button', { name: 'FS', exact: true }).getAttribute('aria-pressed')) === 'true', 'track should follow');
await page.getByRole('button', { name: 'Exit' }).click();
await page.getByRole('button', { name: 'Oregon', exact: true }).click();

// ---- Decision trees.
await goTo(page, 'Decision Trees');
await page.getByRole('button', { name: 'No', exact: true }).click();
await page.getByRole('button', { name: 'Yes', exact: true }).click();
await page.getByRole('heading', { name: 'Obliterated corner' }).waitFor();
await page.getByRole('button', { name: 'Restart' }).click();
assert((await page.locator('.tree-path > li').count()) === 1, 'restart should return to the first question');

// ---- Calculator lab.
await goTo(page, 'Calculator Lab');
const keys = async (...names) => {
  for (const name of names) await page.locator('.keypad').getByRole('button', { name, exact: true }).click();
};
const display = () => page.getByTestId('calc-display').innerText();
await page.getByRole('button', { name: 'RPN', exact: true }).click();
await keys('3', 'ENTER', '8', '×');
assert((await display()) === '24', `RPN 3 ENTER 8 × gave ${await display()}`);
await keys('STO', 'C', 'RCL');
assert((await display()) === '24', 'STO then RCL should return 24');
await keys('C', '9', 'ENTER', '4', 'x↔y');
assert((await display()) === '9', 'x↔y should swap');
await page.getByRole('button', { name: 'Algebraic', exact: true }).click();
await keys('4', '7', '.', '1', '5', '3', '0', 'DMS→DD');
assert(Math.abs(Number(await display()) - 47.258333) < 0.0001, `DMS→DD gave ${await display()}`);
await keys('C', '9', '÷', '0', 'ENTER');
assert((await display()) === 'Error', 'dividing by zero should report an error');
await keys('C');
await page.getByRole('button', { name: 'Rec', exact: true }).click();
await page.locator('.outcome', { hasText: '191.511' }).waitFor();
await page.getByRole('button', { name: 'Pol', exact: true }).click();
await page.locator('.outcome', { hasText: '404.969' }).waitFor();
await page.getByLabel('Drill answer').fill('47.258333');
await page.keyboard.press('Enter');
await page.locator('.drill-result.right').waitFor();
for (const [id, text] of [['casio', 'SHIFT'], ['ti36x', 'math'], ['hp35s-rpn', 'MODE 5']]) {
  await page.getByLabel('My Allowed Calculator').selectOption(id);
  assert((await page.locator('.keystrokes').innerText()).includes(text), `keystroke coach did not follow ${id}`);
}

// ---- Binder crosswalk persists.
await goTo(page, 'Binder & Weak Spots');
await page.getByLabel('Binder for ORS 209 County Surveyors').fill('Blue binder');
await page.getByLabel('Tab for ORS 209 County Surveyors').fill('Tab 4');
await page.reload({ waitUntil: 'networkidle' });
await goTo(page, 'Binder & Weak Spots');
assert((await page.getByLabel('Binder for ORS 209 County Surveyors').inputValue()) === 'Blue binder', 'binder did not persist');
assert((await page.getByLabel('Tab for ORS 209 County Surveyors').inputValue()) === 'Tab 4', 'tab did not persist');

// ---- Keyboard: visible focus, Escape closes what it should and returns focus.
await page.goto(base, { waitUntil: 'networkidle' });
await page.keyboard.press('Tab');
assert((await page.evaluate(() => document.activeElement.textContent)) === 'Skip to content', 'skip link should come first');
await page.keyboard.press('Tab');
assert((await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)) === 'solid', 'focus ring missing');
await page.getByRole('button', { name: 'Quick Practice' }).click();
await page.getByRole('button', { name: 'Calculator', exact: true }).click();
await page.locator('.calc-overlay').getByRole('button', { name: '7', exact: true }).click();
await page.keyboard.press('Escape');
assert((await page.locator('.calc-overlay').count()) === 0, 'Escape should close the calculator');
assert((await page.evaluate(() => document.activeElement.textContent)).includes('Calculator'), 'focus should return to the calculator button');

const phone = await open({ width: 390, height: 844, hasTouch: true, isMobile: true });
await phone.getByRole('button', { name: 'Menu', exact: true }).click();
for (let i = 0; i < 16; i += 1) {
  await phone.keyboard.press('Tab');
  assert((await phone.evaluate(() => document.activeElement?.textContent)) !== 'Skip to content', 'Tab reached the skip link while the menu was open');
}
await phone.keyboard.press('Escape');
assert(!(await phone.locator('.sidebar').isVisible()), 'Escape should close the menu');
await phone.locator('.mobile-nav').getByRole('button', { name: 'Quiz', exact: true }).click();
await phone.getByRole('heading', { name: 'Quiz center' }).waitFor();
await phone.locator('.mode-row').first().getByRole('button').click();
assert(!(await phone.locator('.mobile-nav').isVisible()), 'the action bar replaces the tab bar in a session');

await finish('browser QA');
