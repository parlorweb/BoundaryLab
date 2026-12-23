import { useState } from 'react';
import {
  changeSign,
  clearAll,
  createCalc,
  equalsAlg,
  inputDigit,
  setOp,
  unary,
  type CalcState,
} from '../lib/calculator';

export interface Key {
  id: string;
  label?: string;
  kind?: 'op' | 'fn' | 'enter';
}

export function Display({ calc, testId }: { calc: CalcState; testId?: string }) {
  const pending = calc.mode === 'alg' && calc.pendingOp && calc.accumulator !== null;
  const glyph: Record<string, string> = { '*': '×', '/': '÷', '-': '−', '+': '+' };
  return (
    <div className="lcd">
      <div className="lcd-status">
        <span>{calc.mode === 'rpn' ? 'RPN' : 'ALG'}</span>
        <span>{calc.error ?? (pending ? `${calc.accumulator} ${glyph[calc.pendingOp!] ?? calc.pendingOp}` : 'DEG')}</span>
      </div>
      <output className="lcd-value" aria-label="Calculator display" data-testid={testId}>{calc.display}</output>
    </div>
  );
}

export function Keypad({ keys, onPress }: { keys: Key[]; onPress: (id: string) => void }) {
  return (
    <div className="keypad">
      {keys.map((key) => (
        <button key={key.id} type="button" className={`key ${key.kind ?? ''}`} onClick={() => onPress(key.id)}>
          {key.label ?? key.id}
        </button>
      ))}
    </div>
  );
}

const MINI_KEYS: Key[] = [
  { id: '7' }, { id: '8' }, { id: '9' }, { id: '/', label: '÷', kind: 'op' }, { id: 'C', kind: 'op' },
  { id: '4' }, { id: '5' }, { id: '6' }, { id: '*', label: '×', kind: 'op' }, { id: 'sqrt', label: '√x', kind: 'fn' },
  { id: '1' }, { id: '2' }, { id: '3' }, { id: '-', label: '−', kind: 'op' }, { id: '=', kind: 'enter' },
  { id: '0' }, { id: '.' }, { id: '+/-' }, { id: '+', kind: 'op' },
];

/** The four-function pad that opens beside a question. */
export function MiniCalc() {
  const [calc, setCalc] = useState<CalcState>(() => createCalc('alg'));
  const press = (id: string) => {
    if (id === 'C') return setCalc(clearAll(calc));
    if (id === '=') return setCalc(equalsAlg(calc));
    if (id === '+/-') return setCalc(changeSign(calc));
    if (id === 'sqrt') return setCalc(unary(calc, 'sqrt'));
    if (['+', '-', '*', '/'].includes(id)) return setCalc(setOp(calc, id));
    setCalc(inputDigit(calc, id));
  };
  return (
    <>
      <Display calc={calc} />
      <Keypad keys={MINI_KEYS} onPress={press} />
    </>
  );
}
