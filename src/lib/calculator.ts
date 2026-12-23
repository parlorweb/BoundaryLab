export type CalcMode = 'alg' | 'rpn';

export interface CalcState {
  mode: CalcMode;
  display: string;
  stack: [number, number, number, number];
  memory: number;
  pendingOp: string | null;
  accumulator: number | null;
  entering: boolean;
  /** Algebraic mode: the display holds a right-hand operand for `pendingOp`, whether typed, recalled, or computed. */
  hasOperand: boolean;
  liftEnabled: boolean;
  angleMode: 'deg' | 'rad';
  error: string | null;
  lastRec: { lat: number; dep: number } | null;
  lastPol: { distance: number; azimuth: number } | null;
}

export function createCalc(mode: CalcMode = 'alg'): CalcState {
  return {
    mode,
    display: '0',
    stack: [0, 0, 0, 0],
    memory: 0,
    pendingOp: null,
    accumulator: null,
    entering: false,
    hasOperand: false,
    liftEnabled: true,
    angleMode: 'deg',
    error: null,
    lastRec: null,
    lastPol: null,
  };
}

function current(state: CalcState): number {
  const n = Number(state.display);
  return Number.isFinite(n) ? n : 0;
}

export function showNumber(n: number): string {
  if (!Number.isFinite(n)) return 'Error';
  const abs = Math.abs(n);
  if (abs !== 0 && (abs >= 1e10 || abs < 1e-9)) return n.toExponential(8);
  return String(Number(n.toPrecision(12)));
}

function fail(state: CalcState, message: string): CalcState {
  return { ...state, display: 'Error', error: message, entering: false, hasOperand: false, liftEnabled: true };
}

function applyOp(op: string, y: number, x: number): number {
  switch (op) {
    case '+': return y + x;
    case '-': return y - x;
    case '*': return y * x;
    case '/': return x === 0 ? NaN : y / x;
    case 'y^x': return y ** x;
    default: return x;
  }
}

function toRad(state: CalcState, x: number): number {
  return state.angleMode === 'deg' ? (x * Math.PI) / 180 : x;
}

function fromRad(state: CalcState, x: number): number {
  return state.angleMode === 'deg' ? (x * 180) / Math.PI : x;
}

/** Parse HP-style D.MMSS or plain decimal degrees already in the display. */
export function parseDmsPacked(value: number): number {
  const sign = value < 0 ? -1 : 1;
  const abs = Math.abs(value);
  const deg = Math.floor(abs + 1e-12);
  const minutesSeconds = (abs - deg) * 100;
  const min = Math.floor(minutesSeconds + 1e-10);
  const sec = (minutesSeconds - min) * 100;
  if (min >= 60 || sec >= 60) return NaN;
  return sign * (deg + min / 60 + sec / 3600);
}

export function packDms(decimalDeg: number): number {
  const sign = decimalDeg < 0 ? -1 : 1;
  const abs = Math.abs(decimalDeg);
  let deg = Math.floor(abs + 1e-12);
  const minFloat = (abs - deg) * 60;
  let min = Math.floor(minFloat + 1e-10);
  let sec = (minFloat - min) * 60;
  if (sec >= 59.9995) {
    sec = 0;
    min += 1;
  }
  if (min >= 60) {
    min = 0;
    deg += 1;
  }
  return sign * (deg + min / 100 + sec / 10000);
}

function finishEntry(state: CalcState): CalcState {
  const x = current(state);
  return { ...state, display: showNumber(x), stack: [x, state.stack[1], state.stack[2], state.stack[3]], entering: false };
}

export function inputDigit(state: CalcState, digit: string): CalcState {
  if (state.error) state = { ...createCalc(state.mode), memory: state.memory, angleMode: state.angleMode };
  if (!state.entering) {
    let stack = state.stack;
    if (state.mode === 'rpn' && state.liftEnabled) {
      stack = [0, state.stack[0], state.stack[1], state.stack[2]];
    }
    const display = digit === '.' ? '0.' : digit === '-' ? '-' : digit;
    return { ...state, stack, display, entering: true, hasOperand: true, error: null };
  }
  if (digit === '-' ) {
    if (state.display === '0' || state.display === '') return { ...state, display: '-' };
    return changeSign(state);
  }
  if (digit === '.' && state.display.includes('.')) return state;
  if ((state.display === '0' || state.display === '-0') && digit !== '.') {
    return { ...state, display: state.display.startsWith('-') ? `-${digit}` : digit };
  }
  return { ...state, display: state.display + digit };
}

export function changeSign(state: CalcState): CalcState {
  if (state.display === 'Error') return state;
  if (state.entering) {
    if (state.display.startsWith('-')) return { ...state, display: state.display.slice(1) || '0' };
    return { ...state, display: state.display === '0' ? '-0' : `-${state.display}` };
  }
  const x = -current(state);
  return { ...state, display: showNumber(x), stack: [x, state.stack[1], state.stack[2], state.stack[3]], hasOperand: true };
}

export function clearAll(state: CalcState): CalcState {
  return { ...createCalc(state.mode), memory: state.memory, angleMode: state.angleMode };
}

export function enterRpn(state: CalcState): CalcState {
  const ready = state.entering ? finishEntry(state) : state;
  const x = current(ready);
  return {
    ...ready,
    stack: [x, x, ready.stack[1], ready.stack[2]],
    display: showNumber(x),
    entering: false,
    liftEnabled: false,
  };
}

export function setOp(state: CalcState, op: string): CalcState {
  if (state.mode === 'rpn') {
    const ready = state.entering ? finishEntry(state) : state;
    const x = current(ready);
    const y = ready.stack[1];
    const result = applyOp(op, y, x);
    if (!Number.isFinite(result)) return fail(ready, op === '/' ? 'Division by zero' : 'Math error');
    return {
      ...ready,
      stack: [result, ready.stack[2], ready.stack[3], ready.stack[3]],
      display: showNumber(result),
      entering: false,
      liftEnabled: true,
      error: null,
    };
  }
  const x = current(state);
  if (state.pendingOp && state.accumulator !== null && state.hasOperand) {
    const result = applyOp(state.pendingOp, state.accumulator, x);
    if (!Number.isFinite(result)) return fail(state, 'Math error');
    return { ...state, display: showNumber(result), accumulator: result, pendingOp: op, entering: false, hasOperand: false };
  }
  return { ...state, accumulator: x, pendingOp: op, entering: false, hasOperand: false };
}

export function equalsAlg(state: CalcState): CalcState {
  if (state.mode !== 'alg' || !state.pendingOp || state.accumulator === null) return state;
  const result = applyOp(state.pendingOp, state.accumulator, current(state));
  if (!Number.isFinite(result)) return fail(state, 'Math error');
  return { ...state, display: showNumber(result), accumulator: null, pendingOp: null, entering: false, hasOperand: false, error: null };
}

export function unary(state: CalcState, fn: string): CalcState {
  const ready = state.entering ? finishEntry(state) : state;
  const x = current(ready);
  let result = x;
  switch (fn) {
    case 'sin': result = Math.sin(toRad(ready, x)); break;
    case 'cos': result = Math.cos(toRad(ready, x)); break;
    case 'tan': {
      const c = Math.cos(toRad(ready, x));
      if (Math.abs(c) < 1e-12) return fail(ready, 'Undefined tangent');
      result = Math.tan(toRad(ready, x));
      break;
    }
    case 'asin':
      if (x < -1 || x > 1) return fail(ready, 'Domain error');
      result = fromRad(ready, Math.asin(x));
      break;
    case 'acos':
      if (x < -1 || x > 1) return fail(ready, 'Domain error');
      result = fromRad(ready, Math.acos(x));
      break;
    case 'atan': result = fromRad(ready, Math.atan(x)); break;
    case 'sqrt':
      if (x < 0) return fail(ready, 'Square root of negative');
      result = Math.sqrt(x);
      break;
    case 'sq': result = x * x; break;
    case 'inv':
      if (x === 0) return fail(ready, 'Division by zero');
      result = 1 / x;
      break;
    case 'chs': return changeSign(ready);
    case 'toDd': {
      result = parseDmsPacked(x);
      if (!Number.isFinite(result)) return fail(ready, 'Invalid DMS');
      break;
    }
    case 'toDms': result = packDms(x); break;
    default: break;
  }
  return {
    ...ready,
    display: showNumber(result),
    stack: [result, ready.stack[1], ready.stack[2], ready.stack[3]],
    entering: false,
    hasOperand: true,
    liftEnabled: true,
    error: null,
  };
}

export function recSurvey(state: CalcState, azimuth: number, distance: number): CalcState {
  const lat = distance * Math.cos((azimuth * Math.PI) / 180);
  const dep = distance * Math.sin((azimuth * Math.PI) / 180);
  return {
    ...state,
    display: showNumber(lat),
    memory: dep,
    stack: [lat, dep, state.stack[0], state.stack[1]],
    entering: false,
    hasOperand: true,
    liftEnabled: true,
    lastRec: { lat, dep },
    error: null,
  };
}

export function polSurvey(state: CalcState, dN: number, dE: number): CalcState {
  const distance = Math.hypot(dN, dE);
  let azimuth = (Math.atan2(dE, dN) * 180) / Math.PI;
  if (azimuth < 0) azimuth += 360;
  return {
    ...state,
    display: showNumber(distance),
    memory: azimuth,
    stack: [distance, azimuth, state.stack[0], state.stack[1]],
    entering: false,
    hasOperand: true,
    liftEnabled: true,
    lastPol: { distance, azimuth },
    error: null,
  };
}

export function swapXY(state: CalcState): CalcState {
  const ready = state.entering ? finishEntry(state) : state;
  const [x, y, z, t] = ready.stack;
  return { ...ready, stack: [y, x, z, t], display: showNumber(y), entering: false, hasOperand: true, liftEnabled: true };
}

export function rollDown(state: CalcState): CalcState {
  const ready = state.entering ? finishEntry(state) : state;
  const [x, y, z, t] = ready.stack;
  return { ...ready, stack: [y, z, t, x], display: showNumber(y), entering: false, hasOperand: true, liftEnabled: true };
}

export function memStore(state: CalcState): CalcState {
  return { ...state, memory: current(state) };
}

export function memRecall(state: CalcState): CalcState {
  return {
    ...state,
    display: showNumber(state.memory),
    stack: [state.memory, state.stack[1], state.stack[2], state.stack[3]],
    entering: false,
    hasOperand: true,
    liftEnabled: true,
  };
}

export function dropX(state: CalcState): CalcState {
  const [, y, z, t] = state.stack;
  return { ...state, stack: [y, z, t, t], display: showNumber(y), entering: false, hasOperand: true, liftEnabled: true };
}
