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
      expect(q.walkthrough.steps.length).toBeGreaterThan(0);
      expect(q.walkthrough.trap.length).toBeGreaterThan(0);
      const correct = q.choices.filter((c) => c.isCorrect);
      if (q.type === 'single') expect(correct, q.id).toHaveLength(1);
      if (q.type === 'multi' || q.type === 'fill') expect(correct.length).toBeGreaterThan(0);
    }
    expect(QUESTIONS.length).toBeGreaterThan(280);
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
    expect(inverseKeystrokes('ti36x').join(' ')).toMatch(/R►Pr|math angle/);
    expect(inverseKeystrokes('casio').join(' ')).toContain('Pol(');
  });
});
