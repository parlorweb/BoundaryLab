import type { CalculatorId } from '../types';
import { dmsToDd, formatDms } from './math';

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

export function recKeystrokes(calc: CalculatorId, azimuth: number, distance: number): string[] {
  const mathAngle = 90 - azimuth;
  switch (calc) {
    case 'hp35s-rpn':
      return [
        'MODE 1 DEG, MODE 5 RPN',
        `${distance}  ENTER`,
        `${azimuth}`,
        'COS   ×     → latitude  (Dist × cos Az)',
        `${distance}  ENTER`,
        `${azimuth}`,
        'SIN   ×     → departure (Dist × sin Az)',
        'Built-in →REC uses math convention (angle CCW from East), not survey azimuth.',
      ];
    case 'hp35s-alg':
      return [
        'MODE 1 DEG, MODE 4 ALG',
        `${distance}  ×  ${azimuth}  COS  ENTER    → latitude`,
        `${distance}  ×  ${azimuth}  SIN  ENTER    → departure`,
      ];
    case 'casio':
      return [
        'SHIFT MODE Deg',
        'Survey Rec is not Casio Rec. Casio Rec(r, θ) uses θ measured CCW from East.',
        `Math angle = 90 − azimuth = ${mathAngle}°`,
        'SHIFT  (−)   Rec(',
        String(distance),
        'SHIFT  )     ,',
        String(mathAngle),
        ')  =',
        'X = departure (Easting), Y = latitude (Northing) after this conversion',
        `Or compute directly: ${distance} × cos(${azimuth}) and ${distance} × sin(${azimuth})`,
      ];
    case 'ti36x':
      return [
        'mode DEG',
        'TI P►Rx / P►Ry use math convention (angle CCW from East).',
        `Math angle = 90 − ${azimuth} = ${mathAngle}°`,
        'math  →  R↔P  →  1  P►Rx(    then enter distance, math angle)',
        'math  →  R↔P  →  2  P►Ry(',
        `Direct survey method: ${distance} × cos(${azimuth}) = Lat; ${distance} × sin(${azimuth}) = Dep`,
      ];
  }
}

export function inverseKeystrokes(calc: CalculatorId): string[] {
  switch (calc) {
    case 'hp35s-rpn':
      return [
        'ΔE  ENTER  ΔN     [HP →POL expects x then y in math axes]',
        'Left-shift  →POL   → r and θ_math',
        'Survey azimuth = 90° − θ_math, then normalize 0–360',
        'Safer exam method: Dist = √(ΔN²+ΔE²); θ = atan(|ΔE|/|ΔN|); apply quadrant signs',
      ];
    case 'hp35s-alg':
      return [
        'ΔN  x²  +  ΔE  x²  ENTER  √x     → distance',
        'ΔE  ÷  ΔN  ENTER  then right-shift TAN (ATAN)  → quadrant angle',
      ];
    case 'casio':
      return [
        'SHIFT  (+)  Pol(',
        'ΔE   SHIFT )  ,   ΔN   )  =',
        'r = distance; θ is math angle from East, range −180° to 180°',
        'Convert θ to survey azimuth before writing a bearing',
      ];
    case 'ti36x':
      return [
        'math  →  R↔P  →  3  R►Pr( ΔE , ΔN )  enter   → distance',
        'math  →  R↔P  →  4  R►Pθ( ΔE , ΔN )  enter   → math angle',
        'Convert math angle to survey azimuth / bearing',
      ];
  }
}

export function curveKeystrokes(calc: CalculatorId, radius: number, delta: number): string[] {
  const half = delta / 2;
  switch (calc) {
    case 'hp35s-rpn':
      return [
        `${delta} ENTER 2 ÷          → Δ/2`,
        'TAN',
        `${radius} ×                 → T`,
        `${delta}  left-shift →RAD    [or × π ÷ 180]`,
        `${radius} ×                 → L`,
        `${half} SIN  ${radius} ×  2 × → LC`,
      ];
    case 'hp35s-alg':
      return [
        `${radius} × ${half} TAN ENTER     → T`,
        `${radius} × ${delta} × π ÷ 180 ENTER → L`,
        `2 × ${radius} × ${half} SIN ENTER → LC`,
      ];
    case 'casio':
      return [
        `${radius} × tan(${half}) =     → T`,
        `${radius} × ${delta} × π ÷ 180 = → L`,
        `2 × ${radius} × sin(${half}) = → LC`,
      ];
    case 'ti36x':
      return [
        `${radius} × tan(${half}) enter → T`,
        `${radius} × ${delta} × π / 180 enter → L`,
        `2 × ${radius} × sin(${half}) enter → LC`,
      ];
  }
}

export function proportionKeystrokes(calc: CalculatorId, origNear: number, origTotal: number, measTotal: number): string[] {
  switch (calc) {
    case 'hp35s-rpn':
      return [`${origNear} ENTER`, `${measTotal} ×`, `${origTotal} ÷`];
    case 'hp35s-alg':
      return [`${origNear} × ${measTotal} ÷ ${origTotal} ENTER`];
    case 'casio':
    case 'ti36x':
      return [`${origNear} × ${measTotal} ÷ ${origTotal} =`];
  }
}

export function solutionKeys(calc: CalculatorId, kind: string | undefined, prompt: string): string[] {
  if (kind === 'dms') return dmsKeystrokes(calc, 47, 15, 30);
  if (kind === 'latdep') return recKeystrokes(calc, 40, 250);
  if (kind === 'inverse') return inverseKeystrokes(calc);
  if (kind === 'curve') return curveKeystrokes(calc, 800, 28);
  if (kind === 'proportion') return proportionKeystrokes(calc, 20, 40, 40.12);
  if (kind === 'csf') {
    return calc.startsWith('hp35s')
      ? ['0.99992 ENTER', '0.99986 ×     → CSF', '1000 ENTER', 'CSF ÷         → ground distance']
      : ['CSF = 0.99992 × 0.99986', 'ground = 1000 ÷ CSF'];
  }
  if (kind === 'vcurve') {
    return ['Convert grades to decimal first.', 'E = E_PVC + g1·x + A·x²/(2L)', 'Keep A = g2 − g1 in decimal, not percent.'];
  }
  if (kind === 'level' || kind === 'closure') {
    return ['Add, then subtract, in the order the field notes require.', 'Watch signs on foresights and misclosures.'];
  }
  return [
    `Selected calculator: ${CALCULATORS.find((c) => c.id === calc)?.short}`,
    'Identify the formula, then follow the walkthrough steps.',
    prompt.slice(0, 90),
  ];
}

export function formatExampleDms(): string {
  return formatDms(dmsToDd(47, 15, 30), 0);
}
