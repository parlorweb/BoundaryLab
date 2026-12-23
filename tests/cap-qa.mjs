// Every brass-cap question, before and after answering, in both themes on desktop and phone.
// Needs the built app: npm run build && npm run preview -- --port 4173
import { mkdirSync } from 'node:fs';
import { answerAny, assert, inspect, launch, missed, startMode } from './qa-helpers.mjs';

const shots = process.env.QA_SHOTS || 'qa-artifacts';
mkdirSync(shots, { recursive: true });
const IDS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `MON-CAP-0${n}`);

/** Marks that leave the face of the cap, run into each other, or are too small or faint to read. */
function measure() {
  const svg = document.querySelector('.cap svg');
  const face = svg.querySelector('.cap-face').getBoundingClientRect();
  const [cx, cy, r] = [face.x + face.width / 2, face.y + face.height / 2, face.width / 2];
  const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
  const rgb = (color) => color.match(/[\d.]+/g).slice(0, 3).map(Number);
  const luminance = (color) => rgb(color).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const surface = luminance(getComputedStyle(svg.querySelector('.cap-face')).fill);
  const found = [];
  if (svg.getBoundingClientRect().right > window.innerWidth) found.push('cap runs off the side');
  const boxes = [...svg.querySelectorAll('text')].map((el) => ({ el, name: el.textContent, box: el.getBoundingClientRect() }));
  for (const { el, name, box } of boxes) {
    for (const x of [box.left, box.right]) for (const y of [box.top, box.bottom]) {
      if (Math.hypot(x - cx, y - cy) > r) found.push(`"${name}" leaves the cap`);
    }
    const style = getComputedStyle(el);
    if (parseFloat(style.fontSize) * scale < 13) found.push(`"${name}" is ${(parseFloat(style.fontSize) * scale).toFixed(1)}px`);
    if (!style.fontFamily.includes('JetBrains Mono')) found.push(`"${name}" is not in the mono face`);
    const [hi, lo] = [luminance(style.fill), surface].sort((a, b) => b - a);
    if ((hi + 0.05) / (lo + 0.05) < 4.5) found.push(`"${name}" is below 4.5:1`);
  }
  const gaps = [...svg.querySelectorAll('.cap-gap')].map((el) => el.getBoundingClientRect());
  const inside = (p, box) => p.x > box.left && p.x < box.right && p.y > box.top && p.y < box.bottom;
  for (const line of svg.querySelectorAll('.cap-line, .cap-arrow')) {
    const matrix = line.getScreenCTM();
    const covered = (p) => line.matches('.cap-line') && gaps.some((gap) => inside(p, gap));
    for (let i = 0; i <= 100; i += 1) {
      const p = line.getPointAtLength((line.getTotalLength() * i) / 100).matrixTransform(matrix);
      const hit = boxes.find(({ box }) => inside(p, box));
      if (hit && !covered(p)) found.push(`a line crosses "${hit.name}"`);
    }
  }
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
    if (a.box.left < b.box.right && b.box.left < a.box.right && a.box.top < b.box.bottom - 2 && b.box.top < a.box.bottom - 2) found.push(`"${a.name}" overlaps "${b.name}"`);
  }
  return found;
}

const { open, finish } = await launch();
const problems = [];

for (const size of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'phone', width: 390, height: 844, hasTouch: true, isMobile: true }]) {
  for (const theme of ['light', 'dark']) {
    const page = await open({ ...size, theme, seed: { bl2_settings: { selectedExam: 'or' }, bl2_progress: missed('or', IDS) } });
    const minTarget = size.name === 'phone' ? 40 : 32;
    await startMode(page, 'Mistake Clinic');
    await page.evaluate(() => document.fonts.ready);
    const seen = new Set();
    for (let i = 0; i < IDS.length; i += 1) {
      const label = await page.locator('.cap svg').getAttribute('aria-label');
      const where = `cap ${theme} ${size.name} (${label})`;
      seen.add(label);
      for (const problem of [...await page.evaluate(measure), ...await inspect(page, minTarget)]) problems.push(`${where}: ${problem}`);
      const slug = label.replace(/^Survey cap\. /, '').replace(/[^a-z0-9]+/gi, '-').slice(0, 40).toLowerCase();
      await page.screenshot({ path: `${shots}/cap-${theme}-${size.name}-${slug}.png` });
      await answerAny(page);
      await page.getByRole('button', { name: 'Submit Answer' }).click();
      assert(/§4-\d/.test(await page.locator('.verdict').innerText()), `${where}: review does not cite the Manual`);
      for (const problem of await inspect(page, minTarget)) problems.push(`${where} review: ${problem}`);
      await page.getByRole('button', { name: /Next Question|Finish/ }).click();
    }
    assert(seen.size === IDS.length, `saw ${seen.size} of ${IDS.length} caps`);
    await page.context().close();
  }
}

if (problems.length) {
  console.error([...new Set(problems)].join('\n'));
  process.exit(1);
}
await finish('cap QA');
