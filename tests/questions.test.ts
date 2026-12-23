import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../src/data/catalog';
import { CALC_DRILLS } from '../src/data/calcDrills';
import { DECISION_TREES } from '../src/data/trees';
import { AUTHORITIES } from '../src/data/authorities';
import { dmsKeystrokes, recKeystrokes, inverseKeystrokes } from '../src/lib/keystrokes';

describe('question bank integrity', () => {
  it('has unique ids and a single keyed answer for single-choice items', () => {
    const ids = new Set<string>();
    for (const q of QUESTIONS) {
      expect(ids.has(q.id), q.id).toBe(false);
      ids.add(q.id);
      expect(q.prompt.length).toBeGreaterThan(8);
      expect(q.explanation.length).toBeGreaterThan(8);
      expect(q.hint.trim().length, `${q.id} hint`).toBeGreaterThan(0);
      expect(q.hint.trim(), `${q.id} hint`).not.toMatch(/^(think of the acronym|think statutes and rules|official government source|special angle)\.?$/i);
      expect(q.walkthrough.steps.length).toBeGreaterThan(0);
      expect(q.walkthrough.trap.length).toBeGreaterThan(0);
      for (const step of q.walkthrough.steps) {
        expect(step, `${q.id} step`).not.toMatch(/^Think /i);
        expect(step, `${q.id} step`).not.toBe('Sanity-check units, quadrant, and whether the result is physically plausible.');
      }
      expect(q.walkthrough.trap, `${q.id} trap`).not.toMatch(/^Common miss:/i);
      expect(q.trapNote ?? '', `${q.id} trapNote`).not.toMatch(/^Think /i);
      const correct = q.choices.filter((c) => c.isCorrect);
      if (q.type === 'single') expect(correct, q.id).toHaveLength(1);
      if (q.type === 'multi' || q.type === 'fill') expect(correct.length).toBeGreaterThan(0);
    }
    expect(QUESTIONS.length).toBeGreaterThan(280);
  });

  it('gives every question a non-empty, question-specific hint', () => {
    const generic = /^(think of the acronym\.?|think statutes and rules\.?|official government source\.?|official \.gov source\.?|special angle\.?|retrieval speed is what matters on exam day\.?)$/i;
    for (const exam of ['fs', 'ps', 'or'] as const) {
      const pool = QUESTIONS.filter((q) => q.examIds.includes(exam));
      expect(pool.length).toBeGreaterThan(20);
      for (const q of pool) {
        expect(q.hint.trim().length, q.id).toBeGreaterThan(0);
        expect(generic.test(q.hint.trim()), `${q.id}: ${q.hint}`).toBe(false);
      }
    }
    for (const item of ['or1', 'or2', 'or3', 'or4', 'or5']) {
      for (const q of QUESTIONS.filter((question) => question.topicId === item)) {
        expect(q.hint.trim().length, q.id).toBeGreaterThan(0);
      }
    }
    const traverse = QUESTIONS.find((q) => q.prompt.includes('Traverse total length 2,750 ft'));
    expect(traverse?.hint).toMatch(/perimeter|LEC|precision/i);
  });

  it('covers FS, PS, and every Oregon syllabus item', () => {
    for (const exam of ['fs', 'ps', 'or'] as const) {
      expect(QUESTIONS.filter((q) => q.examIds.includes(exam)).length).toBeGreaterThan(20);
    }
    for (const item of ['or1', 'or2', 'or3', 'or4', 'or5']) {
      expect(QUESTIONS.filter((q) => q.topicId === item).length).toBeGreaterThan(8);
    }
  });

  it('keeps decision trees, authorities, and drills internally consistent', () => {
    for (const tree of DECISION_TREES) {
      const ids = new Set(tree.nodes.map((n) => n.id));
      expect(ids.has(tree.startId)).toBe(true);
      for (const node of tree.nodes) {
        if (node.yes) expect(ids.has(node.yes)).toBe(true);
        if (node.no) expect(ids.has(node.no)).toBe(true);
      }
    }
    expect(AUTHORITIES.length).toBeGreaterThan(8);
    expect(CALC_DRILLS.every((d) => Number.isFinite(d.answer))).toBe(true);
  });
});

describe('verified calculator keystroke coaching', () => {
  it('uses the HP 35s keys confirmed on the official emulator', () => {
    const rpn = dmsKeystrokes('hp35s-rpn', 47, 15, 30).join(' ');
    expect(rpn).toContain('47.1530');
    expect(rpn).toContain('HMS→');
    expect(rpn).toContain('yellow');
    expect(rpn).toContain('blue');
    expect(rpn).toContain('9');
  });

  it('warns that Casio and TI polar keys use math convention', () => {
    expect(recKeystrokes('casio', 40, 250).join(' ')).toMatch(/CCW from East|90/);
    const from = { n: 5000, e: 10000 };
    const to = { n: 5340, e: 9780 };
    expect(inverseKeystrokes('ti36x', from, to).join(' ')).toMatch(/R►Pr|math angle/);
    expect(inverseKeystrokes('casio', from, to).join(' ')).toContain('Pol(');
  });
});
