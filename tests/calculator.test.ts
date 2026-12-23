import { describe, expect, it } from 'vitest';
import { createCalc, enter, inputDigit, operate } from '../src/lib/calculatorEngine';

function type(state: ReturnType<typeof createCalc>, digits: string) {
  return [...digits].reduce((s, d) => inputDigit(s, d), state);
}

describe('calculator engine', () => {
  it('keeps the RPN stack through chained addition', () => {
    let s = createCalc('rpn');
    s = enter(type(s, '1'));
    s = enter(type(s, '2'));
    s = type(s, '3');
    s = operate(s, '+');
    s = operate(s, '+');
    expect(Number(s.display)).toBe(6);
  });

  it('evaluates algebraic ENTER like equals', () => {
    let s = createCalc('alg');
    s = type(s, '3');
    s = operate(s, '+');
    s = type(s, '4');
    s = enter(s);
    expect(Number(s.display)).toBe(7);
  });
});
