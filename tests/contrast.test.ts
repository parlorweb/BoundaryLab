import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

function tokens(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const block = css.slice(start, css.indexOf('\n}', start));
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map((m) => [m[1], m[2]]));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT: [string, string[]][] = [
  ['ink', ['canvas', 'surface', 'recess', 'accent-wash', 'correct-wash', 'hint-wash', 'incorrect-wash']],
  ['ink-2', ['canvas', 'surface', 'recess', 'accent-wash', 'correct-wash', 'hint-wash', 'incorrect-wash']],
  ['accent-ink', ['canvas', 'surface', 'recess', 'accent-wash']],
  ['correct-ink', ['canvas', 'surface', 'recess', 'correct-wash']],
  ['hint-ink', ['canvas', 'surface', 'recess', 'hint-wash']],
  ['incorrect-ink', ['canvas', 'surface', 'recess', 'incorrect-wash']],
  ['on-accent', ['accent', 'accent-hover', 'accent-active']],
  ['key-ink', ['key', 'key-hover', 'instrument']],
  ['key-op-ink', ['key', 'key-hover']],
  ['lcd-ink', ['lcd']],
  ['lcd-ink-2', ['lcd']],
];

const CONTROLS: [string, string[]][] = [
  ['line-control', ['canvas', 'surface', 'recess']],
  ['accent', ['canvas', 'surface', 'recess', 'accent-wash']],
  ['correct', ['canvas', 'surface', 'correct-wash']],
  ['hint', ['canvas', 'surface', 'hint-wash']],
  ['incorrect', ['canvas', 'surface', 'incorrect-wash']],
];

describe.each([
  ['Fieldbook Paper', tokens(':root')],
  ['Night Fieldbook', tokens('[data-theme="dark"]')],
])('%s contrast', (_name, theme) => {
  const check = (pairs: [string, string[]][], floor: number) => {
    for (const [fg, grounds] of pairs) {
      for (const bg of grounds) {
        expect(contrast(theme[fg], theme[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(floor);
      }
    }
  };
  it('keeps text at 4.5:1 or better', () => check(TEXT, 4.5));
  it('keeps control boundaries and state marks at 3:1 or better', () => check(CONTROLS, 3));
});

describe('locked palette', () => {
  it('matches the hex values in DESIGN.md', () => {
    const spec = readFileSync(new URL('../DESIGN.md', import.meta.url), 'utf8').toLowerCase();
    const light = tokens(':root');
    const dark = tokens('[data-theme="dark"]');
    for (const name of Object.keys(light)) {
      const row = spec.split('\n').find((line) => line.startsWith(`| \`--${name}\``));
      expect(row, `--${name} is documented`).toBeDefined();
      expect(row, `--${name} light`).toContain(light[name]);
      expect(row, `--${name} dark`).toContain(dark[name] ?? light[name]);
    }
  });
});
