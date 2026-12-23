import { describe, expect, it } from 'vitest';
import {
  azimuthToBearing,
  bearingToAzimuth,
  compassCorrection,
  ddToDms,
  dmsToDd,
  doubleProportion,
  elevationFactor,
  gridToGround,
  groundToGrid,
  horizontalCurve,
  inverse,
  latDep,
  levelLoopMisclosure,
  linearClosure,
  relativePrecision,
  singleProportionDistance,
  verticalCurveElevation,
  verticalCurveTurningPoint,
} from '../src/lib/math';
import { CALC_DRILLS } from '../src/data/calcDrills';
import { EXTRA_QUESTIONS } from '../src/data/extraQuestions';

describe('survey math helpers', () => {
  it('converts DMS and decimal degrees both ways', () => {
    expect(dmsToDd(47, 15, 30)).toBeCloseTo(47.258333333, 8);
    const dms = ddToDms(47.258333333);
    expect(dms.deg).toBe(47);
    expect(dms.min).toBe(15);
    expect(dms.sec).toBeCloseTo(30, 3);
    expect(dmsToDd(-12, 30, 0)).toBeCloseTo(-12.5, 8);
  });

  it('converts bearings and azimuths in every quadrant', () => {
    expect(bearingToAzimuth('N', 32.9, 'W')).toBeCloseTo(327.1, 5);
    expect(bearingToAzimuth('S', 40, 'W')).toBe(220);
    expect(azimuthToBearing(327.1)).toMatchObject({ ns: 'N', ew: 'W' });
    expect(azimuthToBearing(135).ns).toBe('S');
  });

  it('computes latitude, departure, and inverses', () => {
    const ld = latDep(220, 250);
    expect(ld.lat).toBeCloseTo(-191.5111, 3);
    expect(ld.dep).toBeCloseTo(-160.6969, 3);
    const inv = inverse(5000, 10000, 5340, 9780);
    expect(inv.distance).toBeCloseTo(404.969, 3);
    expect(inv.azimuth).toBeCloseTo(327.0948, 3);
  });

  it('computes closure, precision, and compass rule', () => {
    expect(linearClosure(0.36, -0.48)).toBeCloseTo(0.6, 8);
    expect(relativePrecision(3000, 0.6)).toBeCloseTo(5000, 6);
    expect(compassCorrection(0.5, 420, 2100)).toBeCloseTo(-0.1, 8);
  });

  it('restores corners by single and double proportion', () => {
    expect(singleProportionDistance(20, 20, 40.12)).toBeCloseTo(20.06, 8);
    const dp = doubleProportion({
      origNorth: 20, origSouth: 20, measNorth: 20.1, measSouth: 20.1,
      origEast: 20, origWest: 20, measEast: 20.05, measWest: 20.05,
    });
    expect(dp.northingRatio).toBeCloseTo(20.1, 8);
    expect(dp.eastingRatio).toBeCloseTo(20.05, 8);
  });

  it('computes horizontal and vertical curve elements', () => {
    const c = horizontalCurve(800, 28);
    expect(c.tangent).toBeCloseTo(199.4624, 3);
    expect(c.length).toBeCloseTo(390.9538, 3);
    expect(c.longChord).toBeCloseTo(387.0750, 3);
    expect(c.midOrdinate).toBeCloseTo(23.7634, 3);
    expect(c.external).toBeCloseTo(24.4909, 3);
    expect(verticalCurveElevation({ pvcElev: 210, g1: 0.02, g2: -0.03, length: 400, x: 150 })).toBeCloseTo(211.59375, 5);
    expect(verticalCurveTurningPoint(0.02, -0.03, 400)).toBeCloseTo(160, 8);
  });

  it('converts grid and ground with elevation and combined factors', () => {
    const height = 20_906_000 * (1 / 0.99986 - 1);
    expect(elevationFactor(height)).toBeCloseTo(0.99986, 8);
    expect(gridToGround(1000, 0.99978)).toBeCloseTo(1000.22005, 4);
    expect(groundToGrid(1000.22005, 0.99978)).toBeCloseTo(1000, 3);
    expect(levelLoopMisclosure([4.82, 5.11], [7.15, 2.80])).toBeCloseTo(-0.02, 8);
  });
});

describe('calculator drill keys match formulas', () => {
  it('stores answers that agree with the math helpers', () => {
    const byId = Object.fromEntries(CALC_DRILLS.map((d) => [d.id, d]));
    expect(byId['cd-dms'].answer).toBeCloseTo(dmsToDd(47, 15, 30), 8);
    expect(byId['cd-lat'].answer).toBeCloseTo(latDep(220, 250).lat, 6);
    expect(byId['cd-inv'].answer).toBeCloseTo(inverse(5000, 10000, 5340, 9780).distance, 6);
    expect(byId['cd-sp'].answer).toBeCloseTo(20.06, 8);
    expect(byId['cd-t'].answer).toBeCloseTo(horizontalCurve(800, 28).tangent, 6);
    expect(byId['cd-l'].answer).toBeCloseTo(horizontalCurve(800, 28).length, 6);
    expect(byId['cd-lc'].answer).toBeCloseTo(horizontalCurve(800, 28).longChord, 6);
    expect(byId['cd-vc'].answer).toBeCloseTo(211.59375, 5);
    expect(byId['cd-hp'].answer).toBeCloseTo(160, 8);
    expect(byId['cd-csf'].answer).toBeCloseTo(0.99992 * 0.99986, 10);
    expect(byId['cd-gg'].answer).toBeCloseTo(1000 / 0.99978, 6);
    expect(byId['cd-lec'].answer).toBeCloseTo(0.6, 8);
    expect(byId['cd-lvl'].answer).toBeCloseTo(-0.028, 8);
  });
});

describe('extra numeric questions agree with their explanations', () => {
  const keyed: Record<string, string> = {
    'FS-HC-01': '199.46 ft',
    'FS-HC-02': '390.95 ft',
    'FS-HC-03': '387.08 ft',
    'FS-VC-01': '211.59 ft',
    'FS-VC-02': '160 ft',
    'FS-LD-01': 'Lat −191.51 ft, Dep −160.70 ft',
    'FS-CL-01': '0.60 ft',
    'FS-LV-01': '510.07 ft',
    'FS-LV-02': '−0.028 ft',
    'FS-DMS-01': '47.258333°',
    'OR1-SP-01': '20.06 ch',
    'OR5-CSF-01': '0.99978',
    'OR5-GG-01': '1,000.220 ft',
    'FS-AREA-01': '4.00 acres',
  };

  it('keys the computed choice and mentions the same result in the explanation', () => {
    for (const [id, answer] of Object.entries(keyed)) {
      const q = EXTRA_QUESTIONS.find((item) => item.id === id);
      expect(q, id).toBeTruthy();
      const correct = q!.choices.find((c) => c.isCorrect)?.text;
      expect(correct).toBe(answer);
      const numeric = answer.replace(/[^0-9.+-]/g, '');
      if (numeric) expect(q!.explanation.replace(/,/g, '')).toContain(numeric.slice(0, 4));
    }
  });
});
