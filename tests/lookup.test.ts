import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../src/data/catalog';
import { gradeLookup, lookupAnswers, lookupOptions } from '../src/lib/lookup';

const byId = (id: string) => QUESTIONS.find((q) => q.id === id)!;
const ids = (id: string) => lookupAnswers(byId(id)).map((a) => a.id);

describe('authority lookup grading', () => {
  it('matches the cited chapter, not just the word ORS', () => {
    expect(ids('OR-21')).toEqual(['ors-209']);
    expect(gradeLookup(byId('OR-21'), 'ors-209')).toBe(true);
    expect(gradeLookup(byId('OR-21'), 'ors-92')).toBe(false);
    expect(gradeLookup(byId('OR-09'), 'ors-93')).toBe(false);
  });

  it('accepts any authority the question cites', () => {
    expect(ids('OR-01').sort()).toEqual(['oar-820', 'ors-672']);
    expect(ids('OR4-PE-01')).toContain('ors-12');
    expect(ids('OR-211')).toEqual(['ocrs']);
  });

  it('leaves uncited questions without an answer, so they are not asked', () => {
    expect(lookupAnswers(byId('MA02'))).toEqual([]);
  });

  it('always offers a correct option for every question it can grade', () => {
    for (const exam of ['fs', 'ps', 'or'] as const) {
      const pool = QUESTIONS.filter((q) => q.examIds.includes(exam) && lookupAnswers(q).length > 0);
      expect(pool.length, exam).toBeGreaterThan(0);
      for (const q of pool) {
        expect(lookupOptions(q, exam).some((a) => gradeLookup(q, a.id)), q.id).toBe(true);
      }
    }
  });
});
