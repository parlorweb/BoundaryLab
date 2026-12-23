import type { CalcProblem, CalculatorId } from '../types';
import { azimuthToBearing, dmsToDd, formatDms } from './math';

export const CALCULATORS: { id: CalculatorId; label: string; short: string }[] = [
  { id: 'hp35s-rpn', label: 'HP 35s (RPN)', short: 'HP 35s RPN' },
  { id: 'hp35s-alg', label: 'HP 35s (Algebraic)', short: 'HP 35s ALG' },
  { id: 'casio', label: 'Casio fx-115ES Plus / fx-991ES Plus', short: 'Casio fx-115/991' },
  { id: 'ti36x', label: 'TI-36X Pro', short: 'TI-36X Pro' },
];

function packedDms(deg: number, min: number, sec: number): string {
  return `${deg}.${String(min).padStart(2, '0')}${String(Math.round(sec)).padStart(2, '0')}`;
}

export function dmsKeystrokes(calc: CalculatorId, deg: number, min: number, sec: number): string[] {
  const packed = packedDms(deg, min, sec);
  const dd = dmsToDd(deg, min, sec);
  switch (calc) {
    case 'hp35s-rpn':
      return [
        'MODE 1  (DEG)',
        'MODE 5  (RPN)',
        packed,
        'Left-shift (yellow), then 9   [HMS→ converts D.MMSS to decimal degrees]',
        `Display ≈ ${dd.toFixed(4)}  (HP 35s default display)`,
        'Right-shift (blue), then 9    [→HMS converts decimal degrees back to D.MMSS]',
      ];
    case 'hp35s-alg':
      return [
        'MODE 1  (DEG)',
        'MODE 4  (ALG)',
        'Left-shift (yellow), then 9  [HMS→]',
        packed,
        'ENTER',
        `Display ≈ ${dd.toFixed(4)}`,
      ];
    case 'casio':
      return [
        'SHIFT  MODE  (SETUP), then Deg. On fx-115ES PLUS, Deg is on the first setup page after the display-format choices; confirm the Deg annunciator.',
        String(deg),
        '° \' "',
        String(min),
        '° \' "',
        String(sec),
        '° \' "',
        '=',
        '° \' "     [toggles the displayed DMS value to decimal degrees]',
        `Decimal ≈ ${dd.toFixed(6)}°`,
      ];
    case 'ti36x':
      return [
        'mode  →  DEG  enter',
        String(deg),
        'math   [opens MATH / NUM / DMS / R↔P]   then move to DMS',
        '1   (°)',
        String(min),
        'math   DMS   2   (′)',
        String(sec),
        'math   DMS   3   (″)',
        'enter',
        `Display ≈ ${dd.toFixed(6)}`,
        'To show DMS again: math → DMS → 6 ►DMS → enter',
      ];
  }
}

type Point = { n: number; e: number };

/** Drops floating-point noise from subtraction without rounding away survey precision. */
function clean(n: number): number {
  return Number(n.toFixed(8));
}

/** A value as it reads in a sentence: −0.05. */
function text(n: number): string {
  const v = clean(n);
  return v < 0 ? `−${Math.abs(v)}` : String(v);
}

/** A value inside an algebraic expression, where a negative needs parentheses: (−0.05). */
function term(n: number): string {
  return clean(n) < 0 ? `(${text(n)})` : text(n);
}

/** RPN entry, where the sign key follows the digits: 0.05 +/-. */
function rpn(n: number): string {
  const v = clean(n);
  return v < 0 ? `${Math.abs(v)} +/-` : String(v);
}

function key(calc: CalculatorId, fn: 'sin' | 'cos' | 'tan' | 'atan' | 'sqrt', arg: string): string {
  const hp = calc === 'hp35s-alg';
  if (fn === 'sqrt') return hp ? `SQRT(${arg})` : `√(${arg})`;
  if (fn === 'atan') return hp ? `ATAN(${arg})` : `tan⁻¹(${arg})`;
  return `${hp ? fn.toUpperCase() : fn}(${arg})`;
}

function square(calc: CalculatorId, n: number): string {
  return calc === 'hp35s-alg' ? `SQ(${text(n)})` : `${term(n)}²`;
}

/** One algebraic expression with the key that evaluates it on this calculator. */
function evaluate(calc: CalculatorId, expression: string, result: string): string {
  const end = calc === 'hp35s-alg' ? 'ENTER' : calc === 'ti36x' ? 'enter' : '=';
  return `${expression} ${end}  → ${result}`;
}

const HP_ALG_FUNCTIONS = 'In ALG mode press the function key first. x² shows as SQ( ) and √x as SQRT( ).';

function bearingLine(azimuth: number): string {
  const { ns, angle, ew } = azimuthToBearing(azimuth);
  const bearing = `${ns} ${text(angle)}° ${ew}`;
  if (ns === 'N' && ew === 'E') return `${bearing}: azimuth = ${text(azimuth)}°`;
  const rule = ns === 'S' ? `180 ${ew === 'W' ? '+' : '−'} ${text(angle)}` : `360 − ${text(angle)}`;
  return `${bearing}: azimuth = ${rule} = ${text(azimuth)}°`;
}

export function recKeystrokes(calc: CalculatorId, azimuth: number, distance: number): string[] {
  const mathAngle = 90 - azimuth;
  const direct = [
    evaluate(calc, `${text(distance)} × ${key(calc, 'cos', text(azimuth))}`, 'latitude'),
    evaluate(calc, `${text(distance)} × ${key(calc, 'sin', text(azimuth))}`, 'departure'),
  ];
  switch (calc) {
    case 'hp35s-rpn':
      return [
        'MODE 1 DEG, MODE 5 RPN',
        `${text(distance)} ENTER`,
        text(azimuth),
        'COS ×  → latitude (Dist × cos Az)',
        `${text(distance)} ENTER`,
        text(azimuth),
        'SIN ×  → departure (Dist × sin Az)',
        'The HP 35s has no polar/rectangular key, so work each component directly.',
      ];
    case 'hp35s-alg':
      return ['MODE 1 DEG, MODE 4 ALG', HP_ALG_FUNCTIONS, ...direct];
    case 'casio':
      return [
        'SHIFT MODE Deg',
        'Survey Rec is not Casio Rec. Casio Rec(r, θ) uses θ measured CCW from East.',
        `Math angle = 90 − azimuth = ${text(mathAngle)}°`,
        'SHIFT  (−)   Rec(',
        text(distance),
        'SHIFT  )     ,',
        text(mathAngle),
        ')  =',
        'X = departure (Easting), Y = latitude (Northing) after this conversion',
        'Or compute directly:',
        ...direct,
      ];
    case 'ti36x':
      return [
        'mode DEG',
        'TI P►Rx / P►Ry use math convention (angle CCW from East).',
        `Math angle = 90 − ${text(azimuth)} = ${text(mathAngle)}°`,
        `math  →  R↔P  →  1  P►Rx( ${text(distance)} , ${text(mathAngle)} )  enter   → departure`,
        `math  →  R↔P  →  2  P►Ry( ${text(distance)} , ${text(mathAngle)} )  enter   → latitude`,
        'Or compute directly:',
        ...direct,
      ];
  }
}

export function inverseKeystrokes(calc: CalculatorId, from: Point, to: Point): string[] {
  const dN = clean(to.n - from.n);
  const dE = clean(to.e - from.e);
  const deltas = [
    `ΔN = ${text(to.n)} − ${text(from.n)} = ${text(dN)}`,
    `ΔE = ${text(to.e)} − ${text(from.e)} = ${text(dE)}`,
  ];
  if (calc === 'casio') {
    return [
      ...deltas,
      `SHIFT  (+)  Pol( ${text(dE)}   SHIFT )  ,   ${text(dN)} )  =`,
      'r = distance; θ is math angle from East, range −180° to 180°',
      'Azimuth = 90 − θ; add 360 if the result is negative',
    ];
  }
  if (calc === 'ti36x') {
    return [
      ...deltas,
      `math  →  R↔P  →  3  R►Pr( ${text(dE)} , ${text(dN)} )  enter   → distance`,
      `math  →  R↔P  →  4  R►Pθ( ${text(dE)} , ${text(dN)} )  enter   → math angle`,
      'Azimuth = 90 − math angle; add 360 if the result is negative',
    ];
  }

  const distance =
    calc === 'hp35s-rpn'
      ? [`${rpn(dN)} x²`, `${rpn(dE)} x² +`, '√x  → distance']
      : [HP_ALG_FUNCTIONS, evaluate(calc, key(calc, 'sqrt', `${square(calc, dN)} + ${square(calc, dE)}`), 'distance')];
  if (dN === 0) {
    const direction = dE === 0 ? 'Both points are the same, so there is no direction.' : `ΔN is 0, so the line runs due ${dE > 0 ? 'East (azimuth 90°)' : 'West (azimuth 270°)'}.`;
    return [...deltas, ...distance, direction];
  }
  const angle =
    calc === 'hp35s-rpn'
      ? [`${text(Math.abs(dE))} ENTER`, `${text(Math.abs(dN))} ÷`, 'ATAN  → bearing angle θ']
      : [evaluate(calc, key(calc, 'atan', `${text(Math.abs(dE))} ÷ ${text(Math.abs(dN))}`), 'bearing angle θ')];
  const quadrant = `${dN > 0 ? 'N' : 'S'}${dE >= 0 ? 'E' : 'W'}`;
  const azimuthRule = { NE: 'θ', SE: '180 − θ', SW: '180 + θ', NW: '360 − θ' }[quadrant];
  return [...deltas, ...distance, ...angle, `Signs of ΔN and ΔE give the ${quadrant} quadrant: azimuth = ${azimuthRule}`];
}

export function curveKeystrokes(calc: CalculatorId, radius: number, delta: number): string[] {
  const half = text(delta / 2);
  const r = text(radius);
  const d = text(delta);
  if (calc === 'hp35s-rpn') {
    return [
      `${d} ENTER 2 ÷  → Δ/2`,
      'TAN',
      `${r} ×  → T`,
      `${d} →RAD    [shifted key, or × π ÷ 180]`,
      `${r} ×  → L`,
      `${half} SIN ${r} × 2 ×  → LC`,
    ];
  }
  return [
    ...(calc === 'hp35s-alg' ? [HP_ALG_FUNCTIONS] : []),
    evaluate(calc, `${r} × ${key(calc, 'tan', half)}`, 'T'),
    evaluate(calc, `${r} × ${d} × π ÷ 180`, 'L'),
    evaluate(calc, `2 × ${r} × ${key(calc, 'sin', half)}`, 'LC'),
  ];
}

export function proportionKeystrokes(calc: CalculatorId, recordNear: number, recordTotal: number, measuredTotal: number): string[] {
  if (calc === 'hp35s-rpn') {
    return [`${text(recordNear)} ENTER`, `${text(measuredTotal)} ×`, `${text(recordTotal)} ÷  → proportioned distance`];
  }
  return [evaluate(calc, `${text(recordNear)} × ${text(measuredTotal)} ÷ ${text(recordTotal)}`, 'proportioned distance')];
}

function csfKeystrokes(calc: CalculatorId, problem: Extract<CalcProblem, { kind: 'csf' }>): string[] {
  const [first, second, op, result] =
    problem.solve === 'factor'
      ? [problem.gridScale, problem.elevationFactor, '×', 'CSF']
      : [problem.gridDistance, problem.csf, '÷', 'ground distance'];
  if (calc === 'hp35s-rpn') return [`${text(first)} ENTER`, `${text(second)} ${op}  → ${result}`];
  return [evaluate(calc, `${text(first)} ${op} ${text(second)}`, result)];
}

function verticalCurveKeystrokes(calc: CalculatorId, problem: Extract<CalcProblem, { kind: 'vcurve' }>): string[] {
  const { g1, g2, length } = problem;
  const a = clean(g2 - g1);
  const setup = [
    `Grades as decimals: g1 = ${text(g1)}, g2 = ${text(g2)}`,
    `A = g2 − g1 = ${text(a)}`,
  ];
  if (problem.solve === 'turning-point') {
    const formula = 'x = −g1 × L ÷ A';
    if (calc === 'hp35s-rpn') {
      return [...setup, formula, `${rpn(-g1)} ENTER`, `${text(length)} ×`, `${rpn(a)} ÷  → distance from PVC`];
    }
    return [...setup, formula, evaluate(calc, `${term(-g1)} × ${text(length)} ÷ ${term(a)}`, 'distance from PVC')];
  }
  const { pvcElev, x } = problem;
  const formula = 'E = E_PVC + g1·x + A·x² ÷ (2L)';
  if (calc === 'hp35s-rpn') {
    return [
      ...setup,
      formula,
      `${rpn(g1)} ENTER`,
      `${text(x)} ×`,
      `${rpn(pvcElev)} +  → tangent elevation`,
      `${rpn(a)} ENTER`,
      `${text(x)} x² ×`,
      `2 ÷ ${text(length)} ÷`,
      '+  → elevation',
    ];
  }
  return [
    ...setup,
    formula,
    ...(calc === 'hp35s-alg' ? [HP_ALG_FUNCTIONS] : []),
    evaluate(calc, `${term(pvcElev)} + ${term(g1)} × ${text(x)} + ${term(a)} × ${square(calc, x)} ÷ (2 × ${text(length)})`, 'elevation'),
  ];
}

function closureKeystrokes(calc: CalculatorId, sumLat: number, sumDep: number): string[] {
  if (calc === 'hp35s-rpn') return [`${rpn(sumLat)} x²`, `${rpn(sumDep)} x² +`, '√x  → linear error of closure'];
  return [
    ...(calc === 'hp35s-alg' ? [HP_ALG_FUNCTIONS] : []),
    evaluate(calc, key(calc, 'sqrt', `${square(calc, sumLat)} + ${square(calc, sumDep)}`), 'linear error of closure'),
  ];
}

function levelKeystrokes(calc: CalculatorId, problem: Extract<CalcProblem, { kind: 'level' }>): string[] {
  if (problem.solve === 'elevation') {
    const { benchmark, backsight, foresight } = problem;
    if (calc === 'hp35s-rpn') {
      return [`${rpn(benchmark)} ENTER`, `${rpn(backsight)} +  → HI`, `${rpn(foresight)} −  → elevation`];
    }
    return [evaluate(calc, `${term(benchmark)} + ${term(backsight)} − ${term(foresight)}`, 'elevation')];
  }
  const { sumBacksights, sumForesights } = problem;
  if (calc === 'hp35s-rpn') return [`${rpn(sumBacksights)} ENTER`, `${rpn(sumForesights)} −  → misclosure (ΣBS − ΣFS)`];
  return [evaluate(calc, `${term(sumBacksights)} − ${term(sumForesights)}`, 'misclosure (ΣBS − ΣFS)')];
}

/** Keystrokes for the given problem's own inputs, or general guidance when it has no structured calculation. */
export function solutionKeys(calc: CalculatorId, problem: CalcProblem | undefined, prompt: string): string[] {
  if (!problem) {
    return [
      `Selected calculator: ${CALCULATORS.find((c) => c.id === calc)?.short}`,
      'Identify the formula, then follow the walkthrough steps.',
      prompt.slice(0, 90),
    ];
  }
  switch (problem.kind) {
    case 'dms': return dmsKeystrokes(calc, problem.deg, problem.min, problem.sec);
    case 'latdep': return [bearingLine(problem.azimuth), ...recKeystrokes(calc, problem.azimuth, problem.distance)];
    case 'inverse': return inverseKeystrokes(calc, problem.from, problem.to);
    case 'curve': return curveKeystrokes(calc, problem.radius, problem.delta);
    case 'proportion': return proportionKeystrokes(calc, problem.recordNear, problem.recordTotal, problem.measuredTotal);
    case 'csf': return csfKeystrokes(calc, problem);
    case 'vcurve': return verticalCurveKeystrokes(calc, problem);
    case 'closure': return closureKeystrokes(calc, problem.sumLat, problem.sumDep);
    case 'level': return levelKeystrokes(calc, problem);
  }
}

export function formatExampleDms(): string {
  return formatDms(dmsToDd(47, 15, 30), 0);
}
