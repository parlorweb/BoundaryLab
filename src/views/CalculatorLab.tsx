import { Check, ChevronRight, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Display, Keypad, type Key } from '../components/Keypad';
import { PageHeader, Segmented } from '../components/ui';
import { CALC_DRILLS } from '../data/calcDrills';
import {
  changeSign,
  clearAll,
  createCalc,
  dropX,
  enterRpn,
  equalsAlg,
  inputDigit,
  memRecall,
  memStore,
  polSurvey,
  recSurvey,
  rollDown,
  setOp,
  showNumber,
  swapXY,
  unary,
  type CalcMode,
  type CalcState,
} from '../lib/calculator';
import { CALCULATORS, solutionKeys } from '../lib/keystrokes';
import type { CalculatorId } from '../types';

const KEYS: Key[] = [
  { id: 'sin', kind: 'fn' }, { id: 'cos', kind: 'fn' }, { id: 'tan', kind: 'fn' }, { id: 'sqrt', label: '√x', kind: 'fn' }, { id: 'C', kind: 'op' },
  { id: 'DMS→DD', kind: 'fn' }, { id: 'DD→DMS', kind: 'fn' }, { id: 'STO', kind: 'fn' }, { id: 'RCL', kind: 'fn' }, { id: 'x↔y', kind: 'fn' },
  { id: '7' }, { id: '8' }, { id: '9' }, { id: '/', label: '÷', kind: 'op' }, { id: 'R↓', kind: 'fn' },
  { id: '4' }, { id: '5' }, { id: '6' }, { id: '*', label: '×', kind: 'op' }, { id: 'Drop', kind: 'fn' },
  { id: '1' }, { id: '2' }, { id: '3' }, { id: '-', label: '−', kind: 'op' }, { id: 'ENTER', kind: 'enter' },
  { id: '0' }, { id: '.' }, { id: '+/-' }, { id: '+', kind: 'op' },
];

function press(calc: CalcState, id: string): CalcState {
  switch (id) {
    case 'C': return clearAll(calc);
    case 'ENTER': return calc.mode === 'rpn' ? enterRpn(calc) : equalsAlg(calc);
    case '+': case '-': case '*': case '/': return setOp(calc, id);
    case '+/-': return changeSign(calc);
    case 'DMS→DD': return unary(calc, 'toDd');
    case 'DD→DMS': return unary(calc, 'toDms');
    case 'sin': case 'cos': case 'tan': case 'sqrt': return unary(calc, id);
    case 'STO': return memStore(calc);
    case 'RCL': return memRecall(calc);
    case 'x↔y': return swapXY(calc);
    case 'R↓': return rollDown(calc);
    case 'Drop': return dropX(calc);
    default: return inputDigit(calc, id);
  }
}

export function CalculatorLab({ calculator }: { calculator: CalculatorId }) {
  const [calc, setCalc] = useState<CalcState>(() => createCalc(calculator === 'hp35s-rpn' ? 'rpn' : 'alg'));
  const [az, setAz] = useState('40');
  const [dist, setDist] = useState('250');
  const [dN, setDN] = useState('340');
  const [dE, setDE] = useState('-220');

  const registers = [
    ...(calc.mode === 'rpn' ? [['Y', calc.stack[1]], ['Z', calc.stack[2]], ['T', calc.stack[3]]] : []),
    ['M', calc.memory],
  ] as [string, number][];

  const onForm = (run: () => void) => (event: FormEvent) => {
    event.preventDefault();
    run();
  };

  return (
    <div className="stack">
      <PageHeader title="Calculator lab">Build the keystrokes until they are automatic, then prove them on a drill.</PageHeader>
      <div className="calc-shell">
        <section className="instrument" aria-labelledby="practice-calc">
          <div className="instrument-head">
            <h2 id="practice-calc">Algebraic &amp; RPN</h2>
            <Segmented<CalcMode>
              label="Entry mode"
              value={calc.mode}
              options={[{ id: 'alg', label: 'Algebraic' }, { id: 'rpn', label: 'RPN' }]}
              onChange={(mode) => setCalc(createCalc(mode))}
            />
          </div>
          <Display calc={calc} testId="calc-display" />
          <dl className="registers" aria-label="Registers">
            {registers.map(([name, value]) => (
              <div key={name}><dt>{name}</dt><dd>{showNumber(value)}</dd></div>
            ))}
          </dl>
          <Keypad keys={KEYS} onPress={(id) => setCalc(press(calc, id))} />
        </section>

        <div className="stack">
          <Drill calculator={calculator} />

          <section>
            <h2 className="group-title">Polar and rectangular</h2>
            <div className="convert">
              <form onSubmit={onForm(() => setCalc(recSurvey(calc, Number(az), Number(dist))))}>
                <h3>Azimuth and distance to ΔN, ΔE</h3>
                <div className="fields">
                  <label className="field">Azimuth °<input aria-label="Azimuth" inputMode="decimal" value={az} onChange={(e) => setAz(e.target.value)} /></label>
                  <label className="field">Distance<input inputMode="decimal" value={dist} onChange={(e) => setDist(e.target.value)} /></label>
                  <button className="btn" type="submit">Rec</button>
                </div>
                {calc.lastRec && (
                  <dl className="outcome">
                    <div><dt>ΔN</dt><dd>{calc.lastRec.lat.toFixed(3)}</dd></div>
                    <div><dt>ΔE</dt><dd>{calc.lastRec.dep.toFixed(3)}</dd></div>
                  </dl>
                )}
              </form>
              <form onSubmit={onForm(() => setCalc(polSurvey(calc, Number(dN), Number(dE))))}>
                <h3>ΔN, ΔE to distance and azimuth</h3>
                <div className="fields">
                  <label className="field">ΔN<input aria-label="Delta N" value={dN} onChange={(e) => setDN(e.target.value)} /></label>
                  <label className="field">ΔE<input aria-label="Delta E" value={dE} onChange={(e) => setDE(e.target.value)} /></label>
                  <button className="btn" type="submit">Pol</button>
                </div>
                {calc.lastPol && (
                  <dl className="outcome">
                    <div><dt>Distance</dt><dd>{calc.lastPol.distance.toFixed(3)}</dd></div>
                    <div><dt>Azimuth</dt><dd>{calc.lastPol.azimuth.toFixed(4)}°</dd></div>
                  </dl>
                )}
              </form>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Drill({ calculator }: { calculator: CalculatorId }) {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const drill = CALC_DRILLS[index];

  return (
    <section className="sheet drill">
      <div className="section-head">
        <div>
          <h2>{drill.title}</h2>
          <p>{drill.prompt}</p>
        </div>
        <span className="num muted">{index + 1} / {CALC_DRILLS.length}</span>
      </div>
      <form
        className="fields"
        onSubmit={(e) => {
          e.preventDefault();
          if (guess.trim()) setResult(Math.abs(Number(guess) - drill.answer) <= drill.tolerance);
        }}
      >
        <label className="field">
          Your answer{drill.unit && ` (${drill.unit})`}
          <input aria-label="Drill answer" value={guess} autoComplete="off" onChange={(e) => { setGuess(e.target.value); setResult(null); }} />
        </label>
        <button className="btn primary" type="submit">Check</button>
        <button
          className="btn"
          type="button"
          onClick={() => { setIndex((index + 1) % CALC_DRILLS.length); setGuess(''); setResult(null); }}
        >
          Next drill <ChevronRight aria-hidden="true" />
        </button>
      </form>
      <div role="status">
        {result !== null && (
          <p className={`drill-result ${result ? 'right' : 'wrong'}`}>
            {result ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
            <span>{result ? 'Correct.' : `Not yet. ${drill.explanation}`}</span>
          </p>
        )}
      </div>
      <h3>Keystroke coach</h3>
      <p className="muted">{CALCULATORS.find((c) => c.id === calculator)?.label}</p>
      <ol className="keystrokes">
        {solutionKeys(calculator, drill.problem, drill.prompt).map((line, i) => <li key={i}>{line}</li>)}
      </ol>
    </section>
  );
}
