import { describe, expect, it } from 'vitest';
import { isDue, leitnerBox, qualityFromAnswer, scheduleSm2 } from '../src/lib/srs';

describe('SM-2 spaced repetition', () => {
  const now = new Date('2026-12-23T12:00:00Z');

  it('maps correctness and confidence onto a quality score', () => {
    expect(qualityFromAnswer(false, 5)).toBe(1);
    expect(qualityFromAnswer(false, 2)).toBe(2);
    expect(qualityFromAnswer(true, 2)).toBe(3);
    expect(qualityFromAnswer(true, 3)).toBe(4);
    expect(qualityFromAnswer(true, 5)).toBe(5);
  });

  it('resets the interval after a failed review', () => {
    const next = scheduleSm2({ ease: 2.5, intervalDays: 6, repetitions: 2, dueAt: now.toISOString() }, 1, now);
    expect(next.repetitions).toBe(0);
    expect(next.intervalDays).toBe(1);
    expect(next.ease).toBeGreaterThanOrEqual(1.3);
  });

  it('uses 1 day, then 6 days, then ease-scaled intervals', () => {
    const first = scheduleSm2(null, 5, now);
    expect(first.intervalDays).toBe(1);
    expect(first.repetitions).toBe(1);
    const second = scheduleSm2(first, 5, now);
    expect(second.intervalDays).toBe(6);
    const third = scheduleSm2(second, 4, now);
    expect(third.intervalDays).toBe(Math.round(6 * second.ease));
  });

  it('never lets ease fall below 1.3', () => {
    let state = scheduleSm2(null, 0, now);
    for (let i = 0; i < 8; i += 1) state = scheduleSm2(state, 0, now);
    expect(state.ease).toBe(1.3);
  });

  it('treats a due timestamp as due and maps Leitner boxes', () => {
    expect(isDue('2026-12-22T00:00:00Z', now)).toBe(true);
    expect(isDue('2026-12-24T00:00:00Z', now)).toBe(false);
    expect(leitnerBox(4, false)).toBe(1);
    expect(leitnerBox(3, true)).toBe(3);
  });
});
