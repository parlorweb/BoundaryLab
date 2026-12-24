// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { QUESTIONS } from '../src/data/catalog';
import { PRIMARY_SOURCE_QUESTIONS } from '../src/data/primarySourceQuestions';
import { Storage } from '../src/lib/storage';
import { toggleSaved } from '../src/lib/study';

const DISALLOWED_PLACEHOLDERS = /^(core|set a|batch|drillset\d|gen-fs|gen-ps|gen-or|gen-fs-ps|ncees-style|boundarylab core|boundarylab exam bank|browns-bcc|plss-manual2009|ors-92-seeds|ors-oar-kit1|propertydesc|unwritten\s*transfers|datumsgps|ocrs-study|pd-guide|dlc-study|case-law|exam strategy.*)$/i;
const DISALLOWED_WEBSITES = /(https?:\/\/|\.gov\/|\.org\/|\.com\/|\bquizlet\b|\bppi2pass\b|\bnlcprep\b|\bschoolofpe\b|\bchegg\b|\bcoursehero\b|\bstudy\.com\b|\bplso\.org\b|\bsecure\.sos\.state\.or\.us\b)/i;
const RECOGNIZED_PRIMARY_SOURCE = /(ORS\s+\d+|OAR\s+(Chapter\s+)?\d+|BLM Manual|ODOT\s+(OCRS|Oregon)|NOAA|NGS|NCEES|ALTA\/NSPS|FEMA|44 CFR|Donation Land Claim Act|Uniform Condominium Act|FGCS|Oregon GIS Framework|Oregon Common Law|OSBEELS|Brown['’]s Boundary Control|Robillard\s*&\s*Wilson|Wattles|Ghilani\s*&\s*Wolf|Sickle|Wolf, Dewitt|Thompson v\. Scott|Woods v\. Hart|Ross v\. DeLorenzo)/i;

describe('primary-source citations across the entire question bank', () => {
  it('gives every single question a non-empty, primary-source authority, citation, and source with no website URLs or placeholders', () => {
    expect(QUESTIONS.length).toBe(370);
    for (const q of QUESTIONS) {
      for (const [label, value] of [
        ['walkthrough.authority', q.walkthrough.authority],
        ['citation', q.citation ?? ''],
        ['source', q.source],
      ] as const) {
        const trimmed = value.trim();
        expect(trimmed.length, `${q.id} ${label} empty`).toBeGreaterThan(4);
        expect(DISALLOWED_PLACEHOLDERS.test(trimmed), `${q.id} ${label} placeholder: ${trimmed}`).toBe(false);
        expect(DISALLOWED_WEBSITES.test(trimmed), `${q.id} ${label} website: ${trimmed}`).toBe(false);
        expect(RECOGNIZED_PRIMARY_SOURCE.test(trimmed), `${q.id} ${label} not a recognized primary source: ${trimmed}`).toBe(true);
      }
    }
  });
});

describe('new primarySourceQuestions bank integrity', () => {
  it('contains 48 original questions covering Item 5 (15), Item 1 (10), Item 4 (8), FS (8), and PS (7)', () => {
    expect(PRIMARY_SOURCE_QUESTIONS).toHaveLength(48);
    expect(PRIMARY_SOURCE_QUESTIONS.filter((q) => q.topicId === 'or5')).toHaveLength(15);
    expect(PRIMARY_SOURCE_QUESTIONS.filter((q) => q.topicId === 'or1')).toHaveLength(10);
    expect(PRIMARY_SOURCE_QUESTIONS.filter((q) => q.topicId === 'or4')).toHaveLength(8);
    expect(PRIMARY_SOURCE_QUESTIONS.filter((q) => q.id.startsWith('FS-P-'))).toHaveLength(8);
    expect(PRIMARY_SOURCE_QUESTIONS.filter((q) => q.id.startsWith('PS-P-'))).toHaveLength(7);
  });

  it('has unique ids, 4 distinct choices, evenly spread answer slots, and non-spoiling hints', () => {
    const slots = [0, 0, 0, 0];
    const ids = new Set<string>();
    for (const q of PRIMARY_SOURCE_QUESTIONS) {
      expect(ids.has(q.id), q.id).toBe(false);
      ids.add(q.id);
      expect(q.type, q.id).toBe('single');
      expect(q.choices, q.id).toHaveLength(4);
      expect(new Set(q.choices.map((c) => c.text)).size, q.id).toBe(4);
      const correctIdx = q.choices.findIndex((c) => c.isCorrect);
      expect(correctIdx, q.id).toBeGreaterThanOrEqual(0);
      expect(q.choices.filter((c) => c.isCorrect), q.id).toHaveLength(1);
      slots[correctIdx] += 1;

      expect(q.hint.trim().length, `${q.id} hint length`).toBeGreaterThan(25);
      expect(q.hint.toLowerCase(), `${q.id} hint quotes answer`).not.toContain(q.choices[correctIdx].text.toLowerCase());
      expect(q.walkthrough.steps.length, `${q.id} steps`).toBeGreaterThanOrEqual(3);
      expect(q.walkthrough.trap.length, `${q.id} trap`).toBeGreaterThan(20);
    }
    expect(slots).toEqual([12, 12, 12, 12]);
  });

  it('does not give answers away by length', () => {
    const longest = PRIMARY_SOURCE_QUESTIONS.filter((q) => {
      const keyLen = q.choices.find((c) => c.isCorrect)!.text.length;
      return q.choices.every((c) => c.isCorrect || c.text.length < keyLen);
    });
    expect(longest.length, longest.map((q) => q.id).join(', ')).toBeLessThanOrEqual(
      Math.floor(PRIMARY_SOURCE_QUESTIONS.length * 0.4),
    );
  });

  it('verifies every numerical calculation in primarySourceQuestions', () => {
    const answerOf = (id: string) => PRIMARY_SOURCE_QUESTIONS.find((q) => q.id === id)!.choices.find((c) => c.isCorrect)!.text;

    // OR5-P-03: Elevation factor R / (R + h)
    const ef = 20_906_000 / (20_906_000 + 3620);
    expect(answerOf('OR5-P-03')).toBe(ef.toFixed(6));

    // OR5-P-04: Grid = Ground * (k * EF)
    const gridDist = 2640 * (1.000018 * 0.99999);
    expect(answerOf('OR5-P-04')).toBe(`${gridDist.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ft`);

    // OR5-P-09: H = h - N
    expect(answerOf('OR5-P-09')).toBe(`${(185.4 - -78.25).toFixed(2)} ft`);

    // OR5-P-10: t = alpha - gamma, gamma = -1° * sin(45°)
    const tDeg = 90 - -1 * Math.sin((45 * Math.PI) / 180);
    const d = Math.floor(tDeg);
    const m = Math.floor((tDeg - d) * 60);
    const s = Math.round(((tDeg - d) * 60 - m) * 60);
    expect(answerOf('OR5-P-10')).toBe(`${d}°${m}'${s}"`);

    // OR1-P-02: Double proportionate measurement
    const nLost = 5278 + (40 / 80) * (10562 - 5278);
    const eLost = 2360 + (40 / 120) * (10274 - 2360);
    expect(answerOf('OR1-P-02')).toBe(
      `N ${nLost.toLocaleString('en-US', { minimumFractionDigits: 2 })}, E ${eLost.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    );

    // OR1-P-05: Fractional Section 6 single proportion
    const sp = 40 * (78.792 / 78.4);
    expect(answerOf('OR1-P-05')).toBe(`${sp.toFixed(2)} ch`);

    // FS-P-01: Horizontal curve PC and PT
    const T = 600 * Math.tan((18 * Math.PI) / 180);
    const L = 600 * ((36 * Math.PI) / 180);
    const pc = 3245 - T;
    const pt = pc + L;
    expect(pc).toBeCloseTo(3050.05, 2);
    expect(pt).toBeCloseTo(3427.04, 2);
    expect(answerOf('FS-P-01')).toBe('PC = Sta. 30+50.05, PT = Sta. 34+27.04');

    // FS-P-02: Sag vertical curve low point
    const xLow = -(-0.024 * 600) / (0.036 - -0.024);
    const eLow = 320 + -0.024 * xLow + (0.06 * xLow * xLow) / (2 * 600);
    expect(xLow).toBeCloseTo(240, 6);
    expect(eLow).toBeCloseTo(317.12, 2);
    expect(answerOf('FS-P-02')).toBe('Sta. 16+40.00, Elev. 317.12 ft');

    // FS-P-03: Inverse-variance weighted mean
    const w1 = 1 / 0.02 ** 2;
    const w2 = 1 / 0.04 ** 2;
    const wMean = (w1 * 12.4 + w2 * 12.45) / (w1 + w2);
    expect(answerOf('FS-P-03')).toBe(`${wMean.toFixed(3)} ft`);

    // FS-P-05: Curvature & refraction
    const cr = 0.0206 * 2.5 ** 2;
    const elev = 500 - (6.45 - cr);
    expect(answerOf('FS-P-05')).toBe(`${elev.toFixed(2)} ft`);

    // FS-P-06: Rational Method Q = C i A
    expect(answerOf('FS-P-06')).toBe(`${(0.8 * 2.5 * 4.5).toFixed(1)} cfs`);

    // FS-P-07: Photogrammetric relief displacement d = r h / H
    expect(answerOf('FS-P-07')).toContain(`${((3.2 * 250) / 4000).toFixed(2)} in.`);

    // FS-P-08: Photo scale f / (H - h)
    expect(answerOf('FS-P-08')).toBe(`1:${((6600 - 600) / 0.5).toLocaleString('en-US')}`);

    // PS-P-01: 2021 ALTA/NSPS RPP
    expect(answerOf('PS-P-01')).toBe(`${(0.07 + 50e-6 * 800).toFixed(2)} ft`);
  });
});

describe('Session & SessionSummary primary-source display', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Math, 'random').mockReturnValue(0.999999);
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => undefined, removeEventListener: () => undefined }));
    vi.stubGlobal('scrollTo', () => undefined);
    Element.prototype.scrollIntoView = () => undefined;
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('hides primary source before submission and displays it in Review and SessionSummary afterwards', () => {
    const sample = PRIMARY_SOURCE_QUESTIONS[0];
    toggleSaved(sample.id);
    Storage.saveSettings({ ...Storage.getSettings(), selectedExam: 'or' });
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Quiz Center' })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Drill Saved Questions/ }));

    expect(document.querySelector('.prompt')?.textContent).toBe(sample.prompt);

    // Must not spoil the primary source before submitting an answer
    expect(screen.queryByTestId('primary-source')).toBeNull();

    // Answer and submit
    const firstChoice = document.querySelector<HTMLButtonElement>('.choice-row .choice')!;
    fireEvent.click(firstChoice);
    fireEvent.click(screen.getByRole('button', { name: 'Submit Answer' }));

    const sourceEl = screen.getByTestId('primary-source');
    expect(sourceEl.textContent).toContain('Primary source:');
    expect(sourceEl.textContent).toContain(sample.citation!);

    // Finish session and verify SessionSummary shows the primary source
    fireEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(screen.getByRole('heading', { name: 'Session complete' })).toBeTruthy();
    expect(document.querySelector('.question-ref .cite')?.textContent).toBe(sample.citation);
  });
});
