import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../src/data/catalog';
import { gradeQuestion, shuffleChoices } from '../src/lib/engine';
import type { Question } from '../src/types';

function present(question: Question): Question {
  return shuffleChoices(question);
}

describe('session choice shuffle', () => {
  it('balances the keyed position of single-answer questions and keeps grading exact', () => {
    const singles = QUESTIONS.filter((q) => q.type === 'single');
    expect(singles.length).toBeGreaterThan(280);

    const positions = [0, 0, 0, 0];
    const rounds = 40;
    for (let round = 0; round < rounds; round += 1) {
      for (const original of singles) {
        const shown = present(original);
        expect(shown.choices.map((c) => c.id).sort()).toEqual(original.choices.map((c) => c.id).sort());
        expect(shown.choices.map((c) => c.choiceKey)).toEqual(shown.choices.map((_, i) => String.fromCharCode(65 + i)));
        expect(shown.choices.filter((c) => c.isCorrect)).toHaveLength(1);

        const keyed = shown.choices.findIndex((c) => c.isCorrect);
        positions[keyed] += 1;

        const correctIds = shown.choices.filter((c) => c.isCorrect).map((c) => c.id);
        expect(gradeQuestion(shown, correctIds)).toBe(true);
        const wrong = shown.choices.find((c) => !c.isCorrect);
        if (wrong) expect(gradeQuestion(shown, [wrong.id])).toBe(false);
      }
    }

    const total = positions.reduce((sum, n) => sum + n, 0);
    expect(total).toBe(singles.length * rounds);
    // A fair shuffle puts the keyed answer in each slot about equally often.
    // The unshuffled bank currently keys A in 200 of 288 singles, so a 40% cap
    // would already fail that bias; 18–32% is a comfortable band around 25%.
    for (const [index, count] of positions.entries()) {
      const share = count / total;
      expect(share, `choice ${String.fromCharCode(65 + index)} share ${share}`).toBeGreaterThan(0.18);
      expect(share, `choice ${String.fromCharCode(65 + index)} share ${share}`).toBeLessThan(0.32);
    }
  });

  it('keeps multi-select and fill-in grading accurate after presentation', () => {
    for (const original of QUESTIONS.filter((q) => q.type === 'multi')) {
      const shown = present(original);
      const correctIds = shown.choices.filter((c) => c.isCorrect).map((c) => c.id);
      expect(gradeQuestion(shown, correctIds)).toBe(true);
      expect(gradeQuestion(shown, correctIds.slice(1))).toBe(false);
      expect(shown.choices.map((c) => c.choiceKey)).toEqual(shown.choices.map((_, i) => String.fromCharCode(65 + i)));
    }

    for (const original of QUESTIONS.filter((q) => q.type === 'fill')) {
      const shown = present(original);
      expect(shown.choices).toEqual(original.choices);
      const accepted = original.choices.find((c) => c.isCorrect)!.text;
      expect(gradeQuestion(shown, [], accepted)).toBe(true);
      expect(gradeQuestion(shown, [], 'not the answer')).toBe(false);
    }
  });
});
