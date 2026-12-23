import { describe, expect, it } from 'vitest';
import {
  changeSign,
  clearAll,
  createCalc,
  dropX,
  enterRpn,
  equalsAlg,
  inputDigit,
  parseDmsPacked,
  packDms,
  polSurvey,
  recSurvey,
  rollDown,
  setOp,
  swapXY,
  unary,
} from '../src/lib/calculator';

function type(state: ReturnType<typeof createCalc>, text: string) {
  return [...text].reduce((s, ch) => inputDigit(s, ch), state);
}

describe('practice calculator', () => {
  it('adds in algebraic mode', () => {
    let s = createCalc('alg');
    s = type(s, '12');
    s = setOp(s, '+');
    s = type(s, '30');
    s = equalsAlg(s);
    expect(s.display).toBe('42');
  });

  it('runs an RPN stack: 3 ENTER 8 ×', () => {
    let s = createCalc('rpn');
    s = type(s, '3');
    s = enterRpn(s);
    s = type(s, '8');
    s = setOp(s, '*');
    expect(s.display).toBe('24');
    expect(s.stack[0]).toBe(24);
  });

  it('lifts the stack and drops after an RPN operation', () => {
    let s = createCalc('rpn');
    s = type(s, '10');
    s = enterRpn(s);
    s = type(s, '4');
    s = setOp(s, '-');
    expect(s.display).toBe('6');
    s = swapXY(s);
    expect(Number(s.display)).toBe(s.stack[0]);
    s = rollDown(s);
    s = dropX(s);
    expect(s.display).not.toBe('Error');
  });

  it('handles negatives, divide-by-zero, and roots', () => {
    let s = createCalc('alg');
    s = type(s, '5');
    s = changeSign(s);
    expect(s.display.startsWith('-')).toBe(true);
    s = clearAll(s);
    s = type(s, '8');
    s = setOp(s, '/');
    s = type(s, '0');
    s = equalsAlg(s);
    expect(s.display).toBe('Error');
    s = clearAll(createCalc('rpn'));
    s = type(s, '9');
    s = unary(s, 'sqrt');
    expect(s.display).toBe('3');
    s = type(createCalc('rpn'), '4');
    s = changeSign(s);
    s = unary(s, 'sqrt');
    expect(s.display).toBe('Error');
  });

  it('converts packed DMS and decimal degrees', () => {
    expect(parseDmsPacked(47.1530)).toBeCloseTo(47.258333, 6);
    expect(packDms(47.258333)).toBeCloseTo(47.1530, 4);
    expect(Number.isNaN(parseDmsPacked(12.75))).toBe(true);
    let s = type(createCalc('rpn'), '47.1530');
    s = unary(s, 'toDd');
    expect(Number(s.display)).toBeCloseTo(47.258333, 5);
    s = unary(s, 'toDms');
    expect(Number(s.display)).toBeCloseTo(47.1530, 3);
  });

  it('computes survey Rec and Pol, including negative departures', () => {
    const rec = recSurvey(createCalc('alg'), 220, 250);
    expect(rec.lastRec?.lat).toBeCloseTo(-191.5111, 3);
    expect(rec.lastRec?.dep).toBeCloseTo(-160.6969, 3);
    const pol = polSurvey(createCalc('alg'), 340, -220);
    expect(pol.lastPol?.distance).toBeCloseTo(404.969, 3);
    expect(pol.lastPol?.azimuth).toBeCloseTo(327.0948, 3);
    const origin = polSurvey(createCalc('alg'), 0, 0);
    expect(origin.lastPol?.distance).toBe(0);
  });

  it('does not lift the stack twice after ENTER', () => {
    let s = createCalc('rpn');
    s = type(s, '5');
    s = enterRpn(s);
    s = type(s, '5');
    s = setOp(s, '+');
    expect(s.display).toBe('10');
  });
});
