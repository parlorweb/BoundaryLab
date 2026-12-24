import { describe, expect, it } from 'vitest';
import { CALC_DRILLS } from '../src/data/calcDrills';
import { QUESTIONS } from '../src/data/catalog';
import { createCalc, enterRpn, inputDigit, changeSign, setOp, unary, type CalcState } from '../src/lib/calculator';
import { CALCULATORS, inverseKeystrokes, solutionKeys } from '../src/lib/keystrokes';
import { inverse } from '../src/lib/math';
import type { CalcProblem, CalculatorId } from '../src/types';

const OPS: Record<string, string> = { '+': '+', '−': '-', '×': '*', '÷': '/' };
const FUNCTIONS: Record<string, string> = { SIN: 'sin', COS: 'cos', TAN: 'tan', ATAN: 'atan', '√x': 'sqrt', 'x²': 'sq' };

const typeNumber = (state: CalcState, digits: string) => [...digits].reduce((s, ch) => inputDigit(s, ch), state);

function pressRpn(state: CalcState, token: string): CalcState | null {
  if (/^\d+(\.\d+)?$/.test(token)) return typeNumber(state, token);
  if (token === 'ENTER') return enterRpn(state);
  if (token === '+/-') return changeSign(state);
  if (token === '→RAD') return setOp(typeNumber(enterRpn(state), String(Math.PI / 180)), '*');
  if (OPS[token]) return setOp(state, OPS[token]);
  if (FUNCTIONS[token]) return unary(state, FUNCTIONS[token]);
  return null;
}

/** Splits "keys  → result  [note]" and drops the note. */
function splitLine(line: string): { keys: string; label?: string } {
  const [keys, label] = line.replace(/\s*\[.*\]\s*$/, '').split(/\s+→ /);
  return { keys: keys.trim(), label: label?.trim() };
}

/** Presses the coached RPN keys on the practice calculator and returns each labelled result. */
function runRpn(lines: string[]): Record<string, number> {
  const results: Record<string, number> = {};
  let state = createCalc('rpn');
  for (const line of lines) {
    const { keys, label } = splitLine(line);
    let next: CalcState | null = state;
    for (const token of keys.split(/\s+/)) next = next && pressRpn(next, token);
    if (!next) continue; // Explanatory line, not keystrokes.
    state = next;
    if (label) results[label] = Number(state.display);
  }
  return results;
}

/** Evaluates each coached algebraic expression with normal precedence, in degrees. */
function runAlgebraic(lines: string[]): Record<string, number> {
  const results: Record<string, number> = {};
  const rad = Math.PI / 180;
  const scope = {
    sin: (x: number) => Math.sin(x * rad),
    cos: (x: number) => Math.cos(x * rad),
    tan: (x: number) => Math.tan(x * rad),
    atan: (x: number) => Math.atan(x) / rad,
    sqrt: Math.sqrt,
    sq: (x: number) => x * x,
    pi: Math.PI,
  };
  for (const line of lines) {
    const match = /^(.+) (?:=|enter|ENTER) {2}→ (.+)$/.exec(line);
    if (!match || line.startsWith('math')) continue;
    const js = match[1]
      .replace(/tan⁻¹/g, 'atan').replace(/√/g, 'sqrt').replace(/²/g, '**2').replace(/π/g, 'pi')
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
      .toLowerCase();
    results[match[2]] = new Function(...Object.keys(scope), `return ${js};`)(...Object.values(scope)) as number;
  }
  return results;
}

const run = (calc: CalculatorId, problem: CalcProblem) => {
  const lines = solutionKeys(calc, problem, '');
  return calc === 'hp35s-rpn' ? runRpn(lines) : runAlgebraic(lines);
};
const drill = (id: string) => CALC_DRILLS.find((d) => d.id === id)!;
const calculators = CALCULATORS.map((c) => c.id);

/** The labelled line that answers each drill. DMS and Casio/TI polar entry are menu-driven and checked separately. */
const ANSWER_LABEL: Record<string, string> = {
  'cd-lat': 'latitude',
  'cd-inv': 'distance',
  'cd-sp': 'proportioned distance',
  'cd-dp': 'proportioned distance',
  'cd-t': 'T',
  'cd-l': 'L',
  'cd-lc': 'LC',
  'cd-vc': 'elevation',
  'cd-hp': 'distance from PVC',
  'cd-csf': 'CSF',
  'cd-gg': 'ground distance',
  'cd-lec': 'linear error of closure',
  'cd-lvl': 'misclosure (ΣBS − ΣFS)',
};

function resultFor(results: Record<string, number>, label: string): number {
  const found = Object.keys(results).find((key) => key === label || key.startsWith(`${label} (`));
  return found === undefined ? NaN : results[found];
}

describe('solution keystrokes use the current problem inputs', () => {
  it.each(calculators)('coaches S 40° W as azimuth 220 on %s, not 40', (calc) => {
    const lines = solutionKeys(calc, drill('cd-lat').problem, drill('cd-lat').prompt);
    expect(lines[0]).toBe('S 40° W: azimuth = 180 + 40 = 220°');
    expect(lines.slice(1).join(' ')).toContain('220');
    expect(lines.slice(1).join(' ')).not.toMatch(/(^|[^\d])40([^\d]|$)/);
    const results = run(calc, drill('cd-lat').problem);
    expect(resultFor(results, 'latitude')).toBeCloseTo(-191.5111, 3);
    expect(resultFor(results, 'departure')).toBeCloseTo(-160.6969, 3);
  });

  it.each(calculators)('uses the 40.20 measured total for double proportion on %s, not 40.12', (calc) => {
    const text = solutionKeys(calc, drill('cd-dp').problem, drill('cd-dp').prompt).join(' ');
    expect(text).toContain('40.2 ');
    expect(text).not.toContain('40.12');
    expect(resultFor(run(calc, drill('cd-dp').problem), 'proportioned distance')).toBeCloseTo(20.1, 8);
    expect(resultFor(run(calc, drill('cd-sp').problem), 'proportioned distance')).toBeCloseTo(20.06, 8);
  });

  for (const calc of calculators) {
    it.each(Object.entries(ANSWER_LABEL))(`reaches the %s answer when its ${calc} keystrokes are carried out`, (id, label) => {
      if (id === 'cd-inv' && (calc === 'casio' || calc === 'ti36x')) return;
      const { problem, answer, tolerance } = drill(id);
      const value = resultFor(run(calc, problem), label);
      expect(Math.abs(value - answer), `${id} on ${calc}: ${value} vs ${answer}`).toBeLessThanOrEqual(tolerance);
    });
  }

  it('has a checked answer for every drill except DMS entry', () => {
    expect(CALC_DRILLS.map((d) => d.id).filter((id) => !ANSWER_LABEL[id])).toEqual(['cd-dms']);
  });

  it.each(calculators)('follows changed inputs instead of a fixed example on %s', (calc) => {
    expect(resultFor(run(calc, { kind: 'curve', radius: 500, delta: 40 }), 'T')).toBeCloseTo(181.985, 3);
    expect(resultFor(run(calc, { kind: 'csf', solve: 'factor', gridScale: 0.9999, elevationFactor: 0.9998 }), 'CSF')).toBeCloseTo(0.99970002, 8);
    expect(resultFor(run(calc, { kind: 'level', solve: 'elevation', benchmark: 512.4, backsight: 4.82, foresight: 7.15 }), 'elevation')).toBeCloseTo(510.07, 8);
    expect(resultFor(run(calc, { kind: 'vcurve', solve: 'elevation', pvcElev: 100, g1: -0.03, g2: 0.01, length: 600, x: 200 }), 'elevation')).toBeCloseTo(95.33333, 4);
    const dms = solutionKeys(calc, { kind: 'dms', deg: 12, min: 5, sec: 9 }, '').join(' ');
    expect(dms).toContain('12.08');
    expect(dms).not.toContain('47');
  });
});

describe('coordinate inverse keystrokes', () => {
  const from = { n: 1000, e: 1000 };
  const quadrants = [
    { to: { n: 1300, e: 1400 }, rule: 'NE quadrant: azimuth = θ', azimuth: (t: number) => t },
    { to: { n: 700, e: 1400 }, rule: 'SE quadrant: azimuth = 180 − θ', azimuth: (t: number) => 180 - t },
    { to: { n: 700, e: 600 }, rule: 'SW quadrant: azimuth = 180 + θ', azimuth: (t: number) => 180 + t },
    { to: { n: 1300, e: 600 }, rule: 'NW quadrant: azimuth = 360 − θ', azimuth: (t: number) => 360 - t },
  ];

  it.each(quadrants)('gives the right distance and azimuth in the $rule case', ({ to, rule, azimuth }) => {
    for (const calc of ['hp35s-rpn', 'hp35s-alg'] as const) {
      const lines = inverseKeystrokes(calc, from, to);
      const results = calc === 'hp35s-rpn' ? runRpn(lines) : runAlgebraic(lines);
      const expected = inverse(from.n, from.e, to.n, to.e);
      expect(lines.at(-1)).toContain(rule);
      expect(results.distance).toBeCloseTo(expected.distance, 6);
      expect(azimuth(results['bearing angle θ'])).toBeCloseTo(expected.azimuth, 6);
    }
  });

  it('enters ΔE before ΔN for the Casio and TI polar functions', () => {
    const problem = drill('cd-inv').problem;
    expect(solutionKeys('casio', problem, '').join(' ')).toMatch(/Pol\( −220 .* 340 \)/);
    expect(solutionKeys('ti36x', problem, '').join(' ')).toContain('R►Pr( −220 , 340 )');
  });

  it('never divides by zero on a due east or west line', () => {
    for (const calc of ['hp35s-rpn', 'hp35s-alg'] as const) {
      const lines = inverseKeystrokes(calc, from, { n: 1000, e: 900 });
      expect(lines.join(' ')).toContain('due West (azimuth 270°)');
      expect(lines.join(' ')).not.toContain('÷');
    }
  });
});

describe('question bank calculation inputs', () => {
  const calcQuestions = QUESTIONS.filter((q) => q.calcProblem);

  /** Numeric givens of a problem as they should be findable in the prompt. */
  function givens(problem: CalcProblem): number[] {
    if (problem.kind === 'latdep') return [problem.distance];
    if (problem.kind === 'inverse') return [problem.from.n, problem.from.e, problem.to.n, problem.to.e];
    if (problem.kind === 'proportion') return [problem.recordNear, problem.measuredTotal];
    if (problem.kind === 'vcurve') {
      const grades = [Math.abs(problem.g1 * 100), Math.abs(problem.g2 * 100), problem.length];
      return problem.solve === 'elevation' ? [...grades, problem.pvcElev, problem.x] : grades;
    }
    return Object.values(problem).filter((v): v is number => typeof v === 'number').map(Math.abs);
  }

  it('matches every structured input to a number in that question or drill prompt', () => {
    expect(calcQuestions).toHaveLength(18);
    const items = [
      ...calcQuestions.map((q) => ({ id: q.id, prompt: q.prompt, problem: q.calcProblem! })),
      ...CALC_DRILLS,
    ];
    for (const { id, prompt, problem } of items) {
      const numbers = (prompt.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(\.\d+)?/g) ?? []).map(Number);
      for (const given of givens(problem)) {
        expect(numbers.some((n) => Math.abs(n - given) < 1e-9), `${id}: ${given} is not in "${prompt}"`).toBe(true);
      }
    }
  });

  it('falls back to general guidance when a question has no structured calculation', () => {
    expect(solutionKeys('casio', undefined, 'Which corner is lost?')).toContain('Which corner is lost?');
  });
});
