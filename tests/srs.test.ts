import { describe, expect, it } from 'vitest';
import { qualityFromResult, sm2Update } from '../src/lib/srs';

describe('SM-2 scheduling', () => {
  it('resets interval after a miss', () => {
    const first = sm2Update(null, 5, 0);
    expect(first.repetitions).toBe(1);
    expect(first.intervalDays).toBe(1);
    const miss = sm2Update(first, 1, 0);
    expect(miss.repetitions).toBe(0);
    expect(miss.intervalDays).toBe(1);
  });

  it('grows interval after successful reviews', () => {
    const a = sm2Update(null, 5, 0);
    const b = sm2Update(a, 5, 0);
    const c = sm2Update(b, 5, 0);
    expect(b.intervalDays).toBe(6);
    expect(c.intervalDays).toBeGreaterThan(6);
    expect(c.ease).toBeGreaterThan(2.4);
  });

  it('maps correctness and confidence to quality', () => {
    expect(qualityFromResult(false, 5)).toBe(2);
    expect(qualityFromResult(true, 5)).toBe(5);
    expect(qualityFromResult(true, 2)).toBe(3);
  });
});
