import { describe, expect, it } from 'vitest';
import { QUESTIONS, TOPICS } from '../src/data/catalog';
import { EXTRA_QUESTIONS } from '../src/data/extraQuestions';
import { horizontalCurve, inverse, round, singleProportion, verticalCurveElevation } from '../src/lib/math';
import { gradeQuestion } from '../src/lib/engine';

describe('question bank', () => {
  it('has unique ids and a correct choice', () => {
    const ids = new Set<string>();
    for (const q of QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.choices.some((c) => c.isCorrect)).toBe(true);
      expect(TOPICS.some((t) => t.id === q.topicId)).toBe(true);
      expect(q.walkthrough?.steps.length).toBeGreaterThan(0);
    }
    expect(QUESTIONS.length).toBeGreaterThan(300);
  });

  it('covers every Oregon syllabus item and FS/PS topics', () => {
    for (const id of ['or1', 'or2', 'or3', 'or4', 'or5', 't1', 't2', 't8', 't12']) {
      expect(QUESTIONS.some((q) => q.topicId === id)).toBe(true);
    }
  });

  it('verifies computed extra-question answers', () => {
    const curve = EXTRA_QUESTIONS.find((q) => q.id === 'FSX-004')!;
    expect(curve.choices.find((c) => c.isCorrect)?.text).toContain(round(horizontalCurve(500, 40).T, 2).toFixed(2));

    const inv = EXTRA_QUESTIONS.find((q) => q.id === 'FSX-003')!;
    expect(inv.choices.find((c) => c.isCorrect)?.text).toContain(round(inverse(5000, 10000, 4780, 10340).distance, 2).toFixed(2));

    const prop = EXTRA_QUESTIONS.find((q) => q.id === 'ORX-101')!;
    expect(prop.choices.find((c) => c.isCorrect)?.text).toContain(round(singleProportion(1320, 5280, 5291.42), 2).toFixed(2));

    const vc = EXTRA_QUESTIONS.find((q) => q.id === 'FSX-006')!;
    expect(vc.choices.find((c) => c.isCorrect)?.text).toContain(String(round(verticalCurveElevation({ g1: 0.024, g2: -0.016, L: 400, elevPvc: 507.2 }, 300), 2)));
  });

  it('grades fill and single questions', () => {
    const fill = QUESTIONS.find((q) => q.id === 'CALC-001')!;
    expect(gradeQuestion(fill, [], '433.01')).toBe(true);
    const single = QUESTIONS.find((q) => q.id === 'FSX-001')!;
    const correct = single.choices.find((c) => c.isCorrect)!;
    expect(gradeQuestion(single, [correct.id])).toBe(true);
  });
});
