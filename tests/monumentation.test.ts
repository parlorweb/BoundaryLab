import { describe, expect, it } from 'vitest';
import { AUTHORITIES } from '../src/data/authorities';
import { QUESTIONS, questionsForExam, questionsForTopic } from '../src/data/catalog';
import { MONUMENTATION_QUESTIONS as BANK } from '../src/data/monumentationQuestions';

/** Column west to east and row north to south in the boustrophedon numbering of a township. */
function place(section: number) {
  const row = Math.floor((section - 1) / 6);
  const step = (section - 1) % 6;
  return { row, col: row % 2 === 0 ? 5 - step : step };
}
const section = (marks?: string[]) => Number(marks?.find((m) => /^S \d+$/.test(m))?.slice(2));

describe('monumentation questions', () => {
  it('adds 28 questions to Oregon Item 1, shared with PS', () => {
    expect(BANK).toHaveLength(28);
    for (const q of BANK) {
      expect(QUESTIONS, q.id).toContain(q);
      expect(questionsForTopic('or1'), q.id).toContain(q);
      expect(questionsForExam('or'), q.id).toContain(q);
      expect(questionsForExam('ps'), q.id).toContain(q);
      expect(questionsForExam('fs'), q.id).not.toContain(q);
    }
  });

  it('gives each question four different choices and spreads the key evenly over A to D', () => {
    const keyed = [0, 0, 0, 0];
    for (const q of BANK) {
      expect(new Set(q.choices.map((c) => c.text)).size, q.id).toBe(4);
      keyed[q.choices.findIndex((c) => c.isCorrect)] += 1;
    }
    expect(keyed).toEqual([7, 7, 7, 7]);
  });

  it('does not give the answer away by length', () => {
    const longest = BANK.filter((q) => {
      const key = q.choices.find((c) => c.isCorrect)!.text.length;
      return q.choices.every((c) => c.isCorrect || c.text.length < key);
    });
    expect(longest.length, longest.map((q) => q.id).join()).toBeLessThanOrEqual(BANK.length * 0.4);
  });

  it('cites the exact Manual section in the explanation and maps to the Chapter IV binder entry that holds it', () => {
    for (const q of BANK) {
      expect(q.citation, q.id).toMatch(/^2009 BLM Manual §4-\d+/);
      const cited = [...q.citation!.matchAll(/§4-(\d+)/g)].map((m) => m[1]);
      for (const n of cited) expect(q.explanation, `${q.id} §4-${n}`).toContain(`§4-${n}`);
      const entry = AUTHORITIES.find((a) => a.id === q.lookupAuthorityId)!;
      const [from, to] = [...entry.citation.matchAll(/§4-(\d+)/g)].map((m) => Number(m[1]));
      expect(cited.some((n) => Number(n) >= from && Number(n) <= to), `${q.id} in ${entry.id}`).toBe(true);
    }
  });

  it('has hints that help without quoting the answer', () => {
    for (const q of BANK) {
      expect(q.hint.length, q.id).toBeGreaterThan(40);
      expect(q.hint.toLowerCase(), q.id).not.toContain(q.choices.find((c) => c.isCorrect)!.text.toLowerCase());
    }
  });
});

describe('brass caps', () => {
  const caps = BANK.filter((q) => q.cap);

  it('covers eight kinds of cap', () => expect(caps).toHaveLength(8));

  it('puts neighboring sections in the right quadrants', () => {
    for (const { id, cap } of caps.filter((q) => q.cap!.sw)) {
      const sw = place(section(cap!.sw));
      const se = place(section(cap!.se));
      expect(se.row, id).toBe(sw.row);
      expect((sw.col + 1) % 6, id).toBe(se.col);
      const north = cap!.nw ? [cap!.nw, cap!.ne] : [cap!.north];
      const [nw, ne] = north.map((marks) => place(section(marks)));
      expect((nw.row + 1) % 6, id).toBe(sw.row);
      expect(nw.col, id).toBe(sw.col);
      if (ne) expect(ne, id).toEqual({ row: nw.row, col: se.col });
    }
  });

  it('puts a standard corner on the south tier of its township', () => {
    const standard = caps.find((q) => q.cap!.north?.includes('SC'))!.cap!;
    expect(place(Number(standard.north!.join(' ').match(/S (\d+)$/)![1])).row).toBe(5);
  });

  it('places township and range the way the Chapter IV figures stamp them', () => {
    const byId = Object.fromEntries(caps.map((q) => [q.id, q.cap!]));
    expect(byId['MON-CAP-01'].nw).toEqual(['T 22 N', 'S 32']);
    expect(byId['MON-CAP-01'].ne).toEqual(['R 14 E', 'S 33']);
    expect(byId['MON-CAP-01'].south).toEqual(['T 21 N']);
    expect(byId['MON-CAP-02'].north).toEqual(['T 15 N']);
    expect(byId['MON-CAP-02'].nw?.[0]).toBe('R 18 E');
    expect(byId['MON-CAP-02'].ne?.[0]).toBe('R 19 E');
    expect(byId['MON-CAP-04'].south).toEqual(['CC']);
    expect(byId['MON-CAP-04'].sw).toEqual(['S 4', 'T 12 N']);
    expect(byId['MON-CAP-04'].se).toEqual(['S 3', 'R 8 E']);
    expect(byId['MON-CAP-05'].west).toBe('MC');
    expect(byId['MON-CAP-05'].north).toEqual(['T 9 S']);
    expect(byId['MON-CAP-05'].south).toEqual(['R 3 W']);
    expect(byId['MON-CAP-05'].ne).toEqual(['S 16']);
    expect(byId['MON-CAP-05'].se).toEqual(['S 21']);
    expect(byId['MON-CAP-06'].north).toEqual(['T 12 S R 5 W']);
    expect(byId['MON-CAP-06'].center).toEqual(['C', '1/4', 'S 9']);
    expect(byId['MON-CAP-08'].north).toEqual(['WC']);
    expect(byId['MON-CAP-08'].nw).toEqual(['T 6 S', 'S 10']);
    expect(byId['MON-CAP-08'].ne).toEqual(['R 11 W', 'S 11']);
  });
});
