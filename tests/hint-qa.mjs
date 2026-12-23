// The Hint button must reveal the question's own hint, on screen, in every quiz mode. Guards the fix from PR #5.
import { answerAny, assert, goTo, launch, MODES, startMode } from './qa-helpers.mjs';

const { open, finish } = await launch();

async function openHint(page, label) {
  await page.getByRole('button', { name: 'Hint', exact: true }).click();
  const panel = page.getByTestId('hint-panel');
  await panel.waitFor({ state: 'visible' });
  const text = (await panel.innerText()).replace(/^Hint\s*/, '').trim();
  assert(text.length > 0, `${label}: hint panel has no question-specific text`);
  await page.waitForFunction(() => {
    const box = document.querySelector('[data-testid="hint-panel"]').getBoundingClientRect();
    const bar = document.querySelector('.quiz-footer').getBoundingClientRect();
    return box.top >= 0 && box.bottom <= bar.top + 1;
  }, null, { timeout: 3000 }).catch(() => { throw new Error(`${label}: hint opened off screen or behind the action bar`); });
  return text;
}

for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 844, hasTouch: true, isMobile: true }]) {
  const page = await open({ ...size, seed: { bl2_settings: { selectedExam: 'or' } } });
  for (const mode of MODES) {
    const label = `${mode} at ${size.width}px`;
    await startMode(page, mode);
    await openHint(page, label);
    const toggle = page.getByRole('button', { name: 'Hide Hint' });
    assert((await toggle.getAttribute('aria-expanded')) === 'true', `${label}: aria-expanded`);
    await toggle.click();
    assert((await page.getByTestId('hint-panel').count()) === 0, `${label}: hint did not hide`);

    await openHint(page, label);
    await answerAny(page);
    await page.getByRole('button', { name: 'Submit Answer' }).click();
    const next = page.getByRole('button', { name: 'Next Question' });
    if (await next.count()) {
      await next.click();
      assert((await page.getByTestId('hint-panel').count()) === 0, `${label}: hint leaked into the next question`);
      await openHint(page, `${label}, second question`);
    }
    await page.getByRole('button', { name: 'Exit' }).click();
  }
}

// Closing and reopening quickly once left the hint under the action bar on a long question.
{
  const page = await open({ width: 390, height: 844, hasTouch: true, isMobile: true, seed: { bl2_settings: { selectedExam: 'or' } } });
  await startMode(page, 'Timed Authority Lookup');
  for (let i = 0; i < 12; i += 1) {
    await openHint(page, `rapid reopen ${i + 1}`);
    await page.getByRole('button', { name: 'Hide Hint' }).click();
  }
}

// The question from the original report.
{
  const page = await open({ seed: { bl2_settings: { selectedExam: 'fs' } } });
  let found = false;
  for (let set = 0; set < 25 && !found; set += 1) {
    await goTo(page, 'Exam Tracks');
    await page.getByRole('button', { name: /COGO, Traverse & Curves/ }).click();
    for (let i = 0; i < 8 && !found; i += 1) {
      if ((await page.locator('.prompt').innerText()).includes('Traverse total length 2,750 ft')) {
        const hint = await openHint(page, 'traverse precision ratio');
        assert(/precision|LEC|perimeter/i.test(hint), `traverse hint is not specific: ${hint}`);
        found = true;
        break;
      }
      await answerAny(page);
      await page.getByRole('button', { name: 'Submit Answer' }).click();
      await page.getByRole('button', { name: /Next Question|Finish/ }).click();
    }
    const exit = page.getByRole('button', { name: 'Exit' });
    if (await exit.count()) await exit.click();
  }
  assert(found, 'did not reach the traverse precision-ratio question');
}

await finish('hint QA');
