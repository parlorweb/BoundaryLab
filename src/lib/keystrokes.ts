import type { CalculatorId } from '../types';
import { ddToDms, formatDms, horizontalCurve, inverse, polarToRect, round } from './math';

export interface KeystrokeGuide {
  title: string;
  calculator: CalculatorId;
  steps: string[];
  result: string;
}

const names: Record<CalculatorId, string> = {
  'hp35s-rpn': 'HP 35s (RPN)',
  'hp35s-alg': 'HP 35s (Algebraic)',
  casio: 'Casio fx-115ES / fx-991ES Plus',
  ti36x: 'TI-36X Pro',
};

export function calculatorName(id: CalculatorId): string {
  return names[id];
}

export function dmsToDdKeys(calc: CalculatorId, d: number, m: number, s: number): KeystrokeGuide {
  const dd = d + m / 60 + s / 3600;
  const packed = d + m / 100 + s / 10000;
  const steps: Record<CalculatorId, string[]> = {
    'hp35s-rpn': [`Enter DMS as ${packed.toFixed(4)}`, 'Press →HR (blue shift, then 6 on many 35s layouts; use the →HR key)', `Display decimal degrees ≈ ${round(dd, 6)}`],
    'hp35s-alg': [`Type ${packed.toFixed(4)}`, 'Press →HR', `Result ≈ ${round(dd, 6)}°`],
    casio: [`${d} °'" ${m} °'" ${s} °'"`, 'Press EXE', `Result ≈ ${round(dd, 6)}°`],
    ti36x: [`${d} °'" ${m} ' ${s} "`, 'Press enter / DMS conversion from the angle menu if needed', `Result ≈ ${round(dd, 6)}°`],
  };
  return { title: 'DMS → decimal degrees', calculator: calc, steps: steps[calc], result: `${round(dd, 6)}°` };
}

export function recKeys(calc: CalculatorId, azimuth: number, distance: number): KeystrokeGuide {
  const { dN, dE } = polarToRect(azimuth, distance);
  const steps: Record<CalculatorId, string[]> = {
    'hp35s-rpn': [
      `Key ${azimuth} ENTER (azimuth, CW from north)`,
      `Key ${distance}`,
      'Use a survey Rec wrapper, or convert: N = Dist × COS(Az), E = Dist × SIN(Az)',
      `Built-in →REC uses math convention (CCW from east) — convert first if using raw →REC`,
    ],
    'hp35s-alg': [
      `Compute ΔN = ${distance} × COS(${azimuth})`,
      `Compute ΔE = ${distance} × SIN(${azimuth})`,
    ],
    casio: [
      `Set Deg mode`,
      `Pol( is inverse; for Rec use Rec(distance, 90−azimuth) because Casio Rec is CCW from east`,
      `Or: ${distance} × cos(${azimuth}) and ${distance} × sin(${azimuth})`,
    ],
    ti36x: [
      `P►Rx( / P►Ry( use math convention`,
      `Survey: ΔN = ${distance} × cos(${azimuth}), ΔE = ${distance} × sin(${azimuth})`,
    ],
  };
  return {
    title: 'Bearing/azimuth + distance → ΔN/ΔE',
    calculator: calc,
    steps: steps[calc],
    result: `ΔN ${round(dN, 3)}, ΔE ${round(dE, 3)}`,
  };
}

export function inverseKeys(calc: CalculatorId, n1: number, e1: number, n2: number, e2: number): KeystrokeGuide {
  const inv = inverse(n1, e1, n2, e2);
  const dms = formatDms(inv.azimuth);
  const steps: Record<CalculatorId, string[]> = {
    'hp35s-rpn': [
      `ΔN = ${n2} − ${n1} = ${round(inv.dN, 3)}`,
      `ΔE = ${e2} − ${e1} = ${round(inv.dE, 3)}`,
      'Distance = √(ΔN² + ΔE²)',
      'Azimuth = atan2(ΔE, ΔN), then convert to quadrant bearing',
    ],
    'hp35s-alg': [
      `ΔN = ${round(inv.dN, 3)}; ΔE = ${round(inv.dE, 3)}`,
      `Dist = √(ΔN²+ΔE²) = ${round(inv.distance, 3)}`,
      `Az = atan(ΔE/ΔN) with quadrant adjustment`,
    ],
    casio: [
      `ΔN = ${round(inv.dN, 3)}, ΔE = ${round(inv.dE, 3)}`,
      `Pol(ΔE, ΔN) gives r and math angle; survey azimuth = 90° − θ (adjust quadrant)`,
      `Or Dist = √(ΔN²+ΔE²), angle = tan⁻¹(|ΔE|/|ΔN|)`,
    ],
    ti36x: [
      `Compute ΔN and ΔE`,
      `Use R►Pr( and R►Pθ( with math convention, then convert to azimuth`,
      `Or √(ΔN²+ΔE²) and tan⁻¹(|ΔE|/|ΔN|)`,
    ],
  };
  return {
    title: 'Coordinate inverse',
    calculator: calc,
    steps: steps[calc],
    result: `${round(inv.distance, 3)} ft, Az ${dms}`,
  };
}

export function curveKeys(calc: CalculatorId, R: number, delta: number): KeystrokeGuide {
  const c = horizontalCurve(R, delta);
  const steps = [
    `T = R × tan(Δ/2) = ${round(c.T, 3)}`,
    `L = R × Δ × π/180 = ${round(c.L, 3)}`,
    `LC = 2R × sin(Δ/2) = ${round(c.LC, 3)}`,
    `M = R(1 − cos(Δ/2)) = ${round(c.M, 3)}`,
    `E = R(1/cos(Δ/2) − 1) = ${round(c.E, 3)}`,
  ];
  const prefix =
    calc.startsWith('hp35s')
      ? ['HP 35s: work in degrees; use TAN, SIN, COS. RPN: key Δ ENTER 2 ÷ trig.']
      : calc === 'casio'
        ? ['Casio: Deg mode. Use tan(, sin(, cos( from the trig keys.']
        : ['TI-36X Pro: Deg mode. Use tan, sin, cos. Store R and Δ in memories.'];
  return { title: 'Horizontal curve elements', calculator: calc, steps: [...prefix, ...steps], result: `T=${round(c.T, 2)} L=${round(c.L, 2)}` };
}

export function proportionKeys(calc: CalculatorId, origThis: number, origTotal: number, measTotal: number): KeystrokeGuide {
  const result = origThis * (measTotal / origTotal);
  return {
    title: 'Single proportionate measurement',
    calculator: calc,
    steps: [
      `New = original × (measured total / record total)`,
      `${origThis} × (${measTotal} / ${origTotal})`,
      calc === 'hp35s-rpn' ? 'RPN: measTotal ENTER origTotal ÷ origThis ×' : 'Compute the ratio first, then multiply',
    ],
    result: `${round(result, 3)}`,
  };
}

export function formatPacked(dd: number): string {
  return ddToDms(dd).packed.toFixed(4);
}
