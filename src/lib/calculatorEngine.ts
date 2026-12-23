export type CalcMode = 'alg' | 'rpn';

export interface CalcState {
  mode: CalcMode;
  display: string;
  stack: number[];
  memory: Record<string, number>;
  pendingOp: string | null;
  accumulator: number | null;
  lastX: number;
  angleMode: 'deg' | 'rad';
  entering: boolean;
}

export function createCalc(mode: CalcMode = 'rpn'): CalcState {
  return {
    mode,
    display: '0',
    stack: [0, 0, 0, 0],
    memory: { A: 0, B: 0, C: 0, M: 0 },
    pendingOp: null,
    accumulator: null,
    lastX: 0,
    angleMode: 'deg',
    entering: false,
  };
}

function current(state: CalcState): number {
  const n = Number(state.display);
  return Number.isFinite(n) ? n : 0;
}

function show(n: number): string {
  if (!Number.isFinite(n)) return 'Error';
  const abs = Math.abs(n);
  if (abs !== 0 && (abs >= 1e10 || abs < 1e-8)) return n.toExponential(8);
  return String(Number(n.toPrecision(12)));
}

function toRad(state: CalcState, x: number): number {
  return state.angleMode === 'deg' ? (x * Math.PI) / 180 : x;
}
function fromRad(state: CalcState, x: number): number {
  return state.angleMode === 'deg' ? (x * 180) / Math.PI : x;
}

export function inputDigit(state: CalcState, digit: string): CalcState {
  const display = !state.entering || state.display === '0' ? digit : state.display + digit;
  return { ...state, display, entering: true };
}

export function inputDot(state: CalcState): CalcState {
  if (state.entering && state.display.includes('.')) return state;
  const display = state.entering ? state.display + '.' : '0.';
  return { ...state, display, entering: true };
}

export function clearAll(state: CalcState): CalcState {
  return { ...createCalc(state.mode), angleMode: state.angleMode, memory: state.memory };
}

export function enter(state: CalcState): CalcState {
  const x = current(state);
  if (state.mode === 'rpn') {
    const stack = [x, state.stack[0], state.stack[1], state.stack[2]];
    return { ...state, stack, display: show(x), entering: false, lastX: x };
  }
  return equals(state);
}

function applyBinary(op: string, y: number, x: number): number {
  switch (op) {
    case '+': return y + x;
    case '-': return y - x;
    case '*': return y * x;
    case '/': return y / x;
    case 'y^x': return y ** x;
    default: return x;
  }
}

export function operate(state: CalcState, op: string): CalcState {
  const x = current(state);
  if (state.mode === 'rpn') {
    const y = state.entering ? state.stack[0] : state.stack[1];
    const xVal = state.entering ? x : state.stack[0];
    const result = applyBinary(op, y, xVal);
    const stack = state.entering
      ? [result, state.stack[1], state.stack[2], state.stack[3]]
      : [result, state.stack[2], state.stack[3], state.stack[3]];
    return { ...state, stack, display: show(result), entering: false, lastX: xVal };
  }
  if (state.pendingOp && state.accumulator !== null && state.entering) {
    const result = applyBinary(state.pendingOp, state.accumulator, x);
    return { ...state, display: show(result), accumulator: result, pendingOp: op, entering: false, lastX: x };
  }
  return { ...state, accumulator: x, pendingOp: op, entering: false };
}

export function equals(state: CalcState): CalcState {
  if (state.mode === 'rpn') return enter(state);
  if (!state.pendingOp || state.accumulator === null) return { ...state, entering: false };
  const x = current(state);
  const result = applyBinary(state.pendingOp, state.accumulator, x);
  return { ...state, display: show(result), accumulator: null, pendingOp: null, entering: false, lastX: x };
}

export function unary(state: CalcState, fn: string): CalcState {
  const x = current(state);
  let result = x;
  switch (fn) {
    case 'chs': result = -x; break;
    case 'sin': result = Math.sin(toRad(state, x)); break;
    case 'cos': result = Math.cos(toRad(state, x)); break;
    case 'tan': result = Math.tan(toRad(state, x)); break;
    case 'asin': result = fromRad(state, Math.asin(x)); break;
    case 'acos': result = fromRad(state, Math.acos(x)); break;
    case 'atan': result = fromRad(state, Math.atan(x)); break;
    case 'sqrt': result = Math.sqrt(x); break;
    case 'sq': result = x * x; break;
    case 'inv': result = 1 / x; break;
    case 'ln': result = Math.log(x); break;
    case 'log': result = Math.log10(x); break;
  }
  if (state.mode === 'rpn') {
    const stack = [...state.stack];
    stack[0] = result;
    return { ...state, stack, display: show(result), entering: false, lastX: x };
  }
  return { ...state, display: show(result), entering: false, lastX: x };
}

/** Survey Rec: Y = azimuth deg, X = distance → ΔN in Y, ΔE in X (RPN) or shown sequentially. */
export function surveyRec(state: CalcState): CalcState {
  if (state.mode === 'rpn') {
    const dist = state.entering ? current(state) : state.stack[0];
    const az = state.entering ? state.stack[0] : state.stack[1];
    const rad = (az * Math.PI) / 180;
    const dN = dist * Math.cos(rad);
    const dE = dist * Math.sin(rad);
    const stack = [dE, dN, state.stack[2], state.stack[3]];
    return { ...state, stack, display: show(dE), entering: false };
  }
  return state;
}

export function surveyPol(state: CalcState): CalcState {
  if (state.mode === 'rpn') {
    const dE = state.entering ? current(state) : state.stack[0];
    const dN = state.entering ? state.stack[0] : state.stack[1];
    const dist = Math.hypot(dN, dE);
    let az = (Math.atan2(dE, dN) * 180) / Math.PI;
    if (az < 0) az += 360;
    const stack = [az, dist, state.stack[2], state.stack[3]];
    return { ...state, stack, display: show(az), entering: false };
  }
  return state;
}

export function dmsToDecimal(state: CalcState): CalcState {
  const packed = current(state);
  const sign = packed < 0 ? -1 : 1;
  const abs = Math.abs(packed);
  const d = Math.floor(abs);
  const mmss = (abs - d) * 100;
  const m = Math.floor(mmss + 1e-10);
  const s = (mmss - m) * 100;
  const dd = sign * (d + m / 60 + s / 3600);
  return unary({ ...state, display: show(dd) }, 'noop') && { ...state, display: show(dd), entering: false };
}

export function decimalToDms(state: CalcState): CalcState {
  const dd = current(state);
  const sign = dd < 0 ? -1 : 1;
  const abs = Math.abs(dd);
  const d = Math.floor(abs);
  const mFloat = (abs - d) * 60;
  const m = Math.floor(mFloat + 1e-10);
  const s = (mFloat - m) * 60;
  const packed = sign * (d + m / 100 + s / 10000);
  return { ...state, display: show(packed), entering: false };
}

export function storeMem(state: CalcState, key: string): CalcState {
  return { ...state, memory: { ...state.memory, [key]: current(state) } };
}

export function recallMem(state: CalcState, key: string): CalcState {
  const v = state.memory[key] ?? 0;
  if (state.mode === 'rpn') {
    const stack = [v, state.stack[0], state.stack[1], state.stack[2]];
    return { ...state, stack, display: show(v), entering: false };
  }
  return { ...state, display: show(v), entering: false };
}
