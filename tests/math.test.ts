import { describe, expect, it } from 'vitest';
import {
  compassRuleCorrection,
  dmsToDd,
  doubleProportion,
  gridToGround,
  horizontalCurve,
  inverse,
  latDepFromBearing,
  linearClosure,
  packedDmsToDd,
  polarToRect,
  rectToPolar,
  singleProportion,
  verticalCurveElevation,
  verticalCurveHighLowX,
} from '../src/lib/math';

describe('survey math', () => {
  it('converts DMS to decimal degrees', () => {
    expect(dmsToDd(47, 15, 30)).toBeCloseTo(47.258333, 5);
    expect(packedDmsToDd(47.1530)).toBeCloseTo(47.258333, 5);
  });

  it('computes latitude and departure', () => {
    const r = latDepFromBearing('N', 30, 'E', 500);
    expect(r.dN).toBeCloseTo(433.0127, 3);
    expect(r.dE).toBeCloseTo(250, 3);
  });

  it('inverts coordinates', () => {
    const r = inverse(5000, 10000, 4780, 10340);
    expect(r.dN).toBeCloseTo(-220, 6);
    expect(r.dE).toBeCloseTo(340, 6);
    expect(r.distance).toBeCloseTo(404.969, 2);
    expect(r.azimuth).toBeCloseTo(122.905, 2);
  });

  it('round-trips polar and rectangular', () => {
    const rec = polarToRect(28, 356.2);
    const pol = rectToPolar(rec.dN, rec.dE);
    expect(pol.distance).toBeCloseTo(356.2, 6);
    expect(pol.azimuth).toBeCloseTo(28, 6);
  });

  it('computes horizontal curve elements', () => {
    const c = horizontalCurve(500, 40);
    expect(c.T).toBeCloseTo(181.985, 2);
    expect(c.L).toBeCloseTo(349.066, 2);
    expect(c.LC).toBeCloseTo(342.020, 2);
  });

  it('computes vertical curve elevation and high point', () => {
    const input = { g1: 0.024, g2: -0.016, L: 400, elevPvc: 507.2 };
    expect(verticalCurveElevation(input, 300)).toBeCloseTo(509.9, 2);
    expect(verticalCurveHighLowX(input)).toBeCloseTo(240, 6);
  });

  it('proportions lost corners', () => {
    expect(singleProportion(1320, 5280, 5291.42)).toBeCloseTo(1322.855, 2);
    const d = doubleProportion({
      origNorth: 2640, origSouth: 2640, measNorth: 2642, measSouth: 2638,
      origEast: 2640, origWest: 2640, measEast: 2641, measWest: 2639,
    });
    expect(d.latFromSouth).toBeCloseTo(2640, 6);
    expect(d.depFromWest).toBeCloseTo(2640, 6);
  });

  it('converts grid to ground and closes a traverse', () => {
    expect(gridToGround(1000, 0.9998)).toBeCloseTo(1000.20004, 4);
    expect(linearClosure(0.84, -1.12)).toBeCloseTo(1.4, 6);
    expect(compassRuleCorrection(0.5, 420, 2100)).toBeCloseTo(-0.1, 6);
  });
});
