import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AUTHORITIES } from '../src/data/authorities';
import { QUESTIONS } from '../src/data/catalog';
import { selectQuestions } from '../src/lib/engine';
import { gradeLookup, lookupOptions, resolveAuthority } from '../src/lib/lookup';

const question = (id: string) => QUESTIONS.find((q) => q.id === id)!;
const tracks = ['fs', 'ps', 'or', 'all'] as const;

beforeEach(() => vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined }));
afterEach(() => vi.unstubAllGlobals());

describe('lookup question selection', () => {
  const pool = (examId: (typeof tracks)[number]) => selectQuestions({ examId, mode: 'lookup', count: QUESTIONS.length });

  it.each(tracks)('only offers %s questions whose expected authority exists and can be picked', (examId) => {
    const questions = pool(examId);
    expect(questions.length).toBeGreaterThan(0);
    for (const q of questions) {
      const expected = resolveAuthority(q);
      expect(expected, q.id).toBeDefined();
      expect(lookupOptions(q, examId), q.id).toContain(expected);
    }
  });

  it('excludes Oregon questions with no authority, such as PLSS-01', () => {
    const ids = new Set(pool('or').map((q) => q.id));
    const unmapped = QUESTIONS.filter((q) => q.examIds.includes('or') && !q.citation && !q.lookupAuthorityId);
    expect(unmapped.length).toBeGreaterThanOrEqual(72);
    expect(unmapped.map((q) => q.id)).toContain('PLSS-01');
    for (const q of unmapped) expect(ids.has(q.id), q.id).toBe(false);
  });

  it('excludes citations that do not identify one binder authority', () => {
    const ids = new Set(pool('all').map((q) => q.id));
    expect(question('OR-04').citation).toBeTruthy();
    expect(question('OR1-SUB-01').citation).toBe('BLM Manual 2009');
    for (const id of ['OR-04', 'OR1-SUB-01', 'UT-04', 'PS-201']) expect(ids.has(id), id).toBe(false);
  });

  it('keeps enough Oregon lookup questions for repeated full-length sets', () => {
    expect(pool('or').length).toBeGreaterThanOrEqual(45);
  });
});

describe('lookup grading', () => {
  it('rejects ORS 368 for OR2-92-01, which expects ORS 92', () => {
    expect(gradeLookup(question('OR2-92-01'), 'ors-92')).toBe(true);
    expect(gradeLookup(question('OR2-92-01'), 'ors-368')).toBe(false);
  });

  it('tells apart the three authorities that cite the same BLM Manual', () => {
    expect(gradeLookup(question('OR1-SP-01'), 'blm-single')).toBe(true);
    expect(gradeLookup(question('OR1-SP-01'), 'blm-double')).toBe(false);
    expect(gradeLookup(question('OR1-DP-01'), 'blm-double')).toBe(true);
    expect(gradeLookup(question('OR1-DP-01'), 'blm-lost')).toBe(false);
  });

  it('accepts exactly one authority for every mapped question', () => {
    for (const q of QUESTIONS.filter((item) => item.lookupAuthorityId)) {
      expect(AUTHORITIES.filter((a) => gradeLookup(q, a.id)).map((a) => a.id), q.id).toEqual([q.lookupAuthorityId]);
    }
  });

  it('never credits a pick on an unmapped question, including an empty pick', () => {
    for (const id of ['', ...AUTHORITIES.map((a) => a.id)]) expect(gradeLookup(question('PLSS-01'), id)).toBe(false);
  });
});

describe('authority mappings', () => {
  // Left out of lookup drills on purpose, because no single authority is a fair answer.
  const UNMAPPED = [
    'OR-01', // Asks for two sources, ORS and OAR, so either pick would be reasonable.
    'DG-304', // Datum questions whose bank citation, ORS 209.250, is the survey-filing statute.
    'DG-310',
  ];

  it('maps each question led by an ORS or OAR chapter in the binder to that chapter', () => {
    const chapter = (text: string) => /^(ORS|OAR) \d+/.exec(text)?.[0];
    const byChapter = new Map(AUTHORITIES.filter((a) => chapter(a.citation)).map((a) => [chapter(a.citation)!, a.id]));
    let checked = 0;
    for (const q of QUESTIONS) {
      const expected = byChapter.get(chapter(q.citation ?? '') ?? '');
      if (!expected) continue;
      if (UNMAPPED.includes(q.id)) {
        expect(q.lookupAuthorityId, q.id).toBeUndefined();
        continue;
      }
      expect(q.lookupAuthorityId, q.id).toBe(expected);
      checked += 1;
    }
    expect(checked).toBeGreaterThan(35);
  });

  it('has unique authority ids and only maps to ids that exist', () => {
    const ids = AUTHORITIES.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of QUESTIONS) if (q.lookupAuthorityId) expect(ids, q.id).toContain(q.lookupAuthorityId);
  });
});
