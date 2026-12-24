import { ArrowRight, Calculator, Check, Flag, Lightbulb, Timer, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { AnswerRow } from '../components/AnswerRow';
import { BrassCap } from '../components/BrassCap';
import { MiniCalc } from '../components/Keypad';
import { QuestionTools } from '../components/QuestionTools';
import { ScaleBar } from '../components/ScaleBar';
import { Segmented, scrollBehavior } from '../components/ui';
import { topicName } from '../data/catalog';
import { gradeQuestion, recordAnswer, selectQuestions } from '../lib/engine';
import { formatDuration } from '../lib/format';
import { CALCULATORS, solutionKeys } from '../lib/keystrokes';
import { gradeLookup, lookupOptions } from '../lib/lookup';
import { strategyTip } from '../lib/strategy';
import { recordSession } from '../lib/study';
import type { StartSession } from '../navigation';
import type { CalculatorId, DrillMode, ExamId, Question, SessionRecord } from '../types';
import { SessionSummary } from './SessionSummary';

const LOW_TIME_SECONDS = 60;
const DEFAULT_CONFIDENCE = 3;

export function Session({ mode, examId, count, timed, topicId, questionIds, calculator, onStart, onExit }: {
  mode: DrillMode;
  examId: ExamId | 'all';
  count: number;
  timed: boolean;
  topicId?: string;
  questionIds?: string[];
  calculator: CalculatorId;
  onStart: StartSession;
  onExit: () => void;
}) {
  const questions = useMemo(() => selectQuestions({ examId, mode, count, topicId, questionIds }), [examId, mode, count, topicId, questionIds]);
  const [startedAt] = useState(() => new Date());
  /** Set once the whole set is answered or time runs out. The last answer can still be on screen. */
  const [record, setRecord] = useState<SessionRecord | null>(null);
  const [finished, setFinished] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [fill, setFill] = useState('');
  const [struck, setStruck] = useState<string[]>([]);
  const [flagged, setFlagged] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [stepsOpen, setStepsOpen] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [confidence, setConfidence] = useState(DEFAULT_CONFIDENCE);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [seconds, setSeconds] = useState(timed ? (mode === 'mock' ? 45 * 60 : 8 * 60) : 0);
  const [lookupPick, setLookupPick] = useState('');
  const [calcOpen, setCalcOpen] = useState(false);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const verdictRef = useRef<HTMLDivElement>(null);
  const calcButtonRef = useRef<HTMLButtonElement>(null);
  const q = questions[index];

  const timeUp = timed && seconds === 0;
  const complete = (graded: Record<string, boolean>) => {
    setRecord(recordSession({ questions, results: graded, examId, mode, topicId, startedAt }));
  };

  useEffect(() => {
    if (timeUp) complete(results);
  }, [timeUp]);

  const running = timed && !record;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (index === 0) return;
    window.scrollTo(0, 0);
    promptRef.current?.focus({ preventScroll: true });
  }, [index]);

  // Instant on purpose: Chrome drops a smooth scroll when the panel is closed and reopened quickly,
  // which leaves the hint hidden under the action bar.
  useEffect(() => {
    if (hintOpen) hintRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [hintOpen]);

  useEffect(() => {
    if (!revealed) return;
    verdictRef.current?.focus({ preventScroll: true });
    verdictRef.current?.scrollIntoView({ block: 'nearest', behavior: scrollBehavior() });
  }, [revealed]);

  const closeCalc = () => {
    setCalcOpen(false);
    calcButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!calcOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCalc();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [calcOpen]);

  const total = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;

  if (!q) {
    return (
      <div className="sheet notice">
        <h1>No questions in this set</h1>
        <p className="muted">Choose another exam track or a different study mode.</p>
        <button className="btn primary" onClick={onExit}>Back to dashboard</button>
      </div>
    );
  }

  if (timeUp || finished) {
    return (
      <SessionSummary timeUp={timeUp} record={record} questions={questions} results={results} onStart={onStart} onExit={onExit} />
    );
  }

  const isLookup = mode === 'lookup';
  const isFlagged = flagged.includes(q.id);
  const answered = isLookup ? Boolean(lookupPick) : q.type === 'fill' ? Boolean(fill.trim()) : selected.length > 0;
  const last = index + 1 === questions.length;

  const submit = () => {
    if (!answered || revealed) return;
    const ok = isLookup ? gradeLookup(q, lookupPick) : gradeQuestion(q, selected, fill);
    const exam = examId !== 'all' && q.examIds.includes(examId) ? examId : q.examIds[0];
    const graded = { ...results, [q.id]: ok };
    recordAnswer({ question: q, examId: exam, isCorrect: ok, confidence });
    setResults(graded);
    if (last) complete(graded);
    setHintOpen(false);
    setRevealed(true);
  };

  const next = () => {
    if (last) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setSelected([]);
    setFill('');
    setStruck([]);
    setRevealed(false);
    setConfidence(DEFAULT_CONFIDENCE);
    setStepsOpen(0);
    setHintOpen(false);
    setLookupPick('');
  };

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  const strike = (id: string) => setStruck((s) => toggle(s, id));

  return (
    <div className="quiz-shell">
      <div className="quiz-top">
        <button className="btn ghost" onClick={onExit}><X aria-hidden="true" /> Exit</button>
        <div className="quiz-count">
          <span className="num">{index + 1} / {questions.length}</span>
          <span className={timed ? `num ${seconds <= LOW_TIME_SECONDS ? 'low' : ''}` : undefined} role={timed ? 'timer' : undefined}>
            <Timer aria-hidden="true" /> {timed ? formatDuration(seconds) : 'Untimed'}
          </span>
        </div>
        <button className={`btn ghost ${isFlagged ? 'flag-on' : ''}`} onClick={() => setFlagged((f) => toggle(f, q.id))}>
          <Flag aria-hidden="true" /> {isFlagged ? 'Flagged' : 'Flag'}
        </button>
      </div>
      <ScaleBar questions={questions} index={index} results={results} flagged={flagged} />

      <article className="sheet question">
        <div className="question-meta">
          <span>{topicName(q.topicId)}</span>
          <Difficulty level={q.difficulty} />
          <QuestionTools question={q} />
        </div>
        <h1 className="prompt" ref={promptRef} tabIndex={-1}>{q.prompt}</h1>
        {q.cap && <BrassCap cap={q.cap} />}

        {mode === 'guided' && (
          <GuidedSteps steps={q.walkthrough.steps} open={stepsOpen} onUnlock={() => setStepsOpen(stepsOpen + 1)} />
        )}

        {isLookup ? (
          <div className="answers" role="group" aria-label="Authorities">
            <p className="answers-note">Which authority should you open first?</p>
            {lookupOptions(q, examId).map((a, i) => (
              <AnswerRow
                key={a.id}
                letter={String.fromCharCode(65 + i)}
                selected={lookupPick === a.id}
                struck={struck.includes(a.id)}
                revealed={revealed}
                correct={gradeLookup(q, a.id)}
                onSelect={() => setLookupPick(a.id)}
                onStrike={() => strike(a.id)}
              >
                {a.label} <span className="cite">{a.citation}</span>
              </AnswerRow>
            ))}
          </div>
        ) : q.type === 'fill' ? (
          <form className="fill" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <label className="field">
              Answer
              <input value={fill} readOnly={revealed} autoComplete="off" onChange={(e) => setFill(e.target.value)} />
            </label>
          </form>
        ) : (
          <div className="answers" role="group" aria-label="Answers">
            {q.type === 'multi' && <p className="answers-note">Select every answer that applies.</p>}
            {q.choices.map((choice) => (
              <AnswerRow
                key={choice.id}
                letter={choice.choiceKey}
                selected={selected.includes(choice.id)}
                struck={struck.includes(choice.id)}
                revealed={revealed}
                correct={choice.isCorrect}
                onSelect={() => setSelected((s) => (q.type === 'multi' ? toggle(s, choice.id) : [choice.id]))}
                onStrike={() => strike(choice.id)}
              >
                {choice.text}
              </AnswerRow>
            ))}
          </div>
        )}

        {revealed && (
          <Review
            question={q}
            calculator={calculator}
            correct={results[q.id]}
            confidence={confidence}
            verdictRef={verdictRef}
          />
        )}

        {!revealed && (
          <div className="confidence">
            <p>How sure are you? <span className="muted">Sets the review date.</span></p>
            <Segmented
              label="Confidence, 1 low to 5 high"
              value={confidence}
              options={[1, 2, 3, 4, 5].map((n) => ({ id: n, label: String(n) }))}
              onChange={setConfidence}
            />
          </div>
        )}

        {hintOpen && !revealed && (
          <div className="hint-panel" id="hint-panel" data-testid="hint-panel" role="status" ref={hintRef}>
            <Lightbulb aria-hidden="true" />
            <div>
              <strong>Hint</strong>
              <p>{q.hint}</p>
            </div>
          </div>
        )}

        <div className="quiz-footer">
          {!revealed && (
            <button
              className={`btn ${hintOpen ? 'hint-on' : ''}`}
              aria-expanded={hintOpen}
              aria-controls={hintOpen ? 'hint-panel' : undefined}
              onClick={() => setHintOpen((open) => !open)}
            >
              <Lightbulb aria-hidden="true" /> {hintOpen ? 'Hide Hint' : 'Hint'}
            </button>
          )}
          <button
            ref={calcButtonRef}
            className="btn calc-toggle"
            aria-expanded={calcOpen}
            onClick={() => setCalcOpen((v) => !v)}
          >
            <Calculator aria-hidden="true" /> <span>Calculator</span>
          </button>
          {revealed ? (
            <button className="btn primary" onClick={next}>
              {last ? 'Finish' : 'Next Question'} {last ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
            </button>
          ) : (
            <button className="btn primary" onClick={submit} disabled={!answered}>
              Submit Answer <ArrowRight aria-hidden="true" />
            </button>
          )}
        </div>
      </article>

      <aside className="margin-note">
        <h2>Strategy</h2>
        <p>{strategyTip(q, mode)}</p>
        {total > 0 && (
          <dl className="tally">
            <div><dt>Answered</dt><dd>{total}</dd></div>
            <div><dt>Correct</dt><dd>{correctCount}</dd></div>
          </dl>
        )}
      </aside>

      {calcOpen && (
        <section className="calc-overlay instrument" aria-label="Calculator">
          <div className="instrument-head">
            <h2>Calculator</h2>
            <button className="icon-btn" aria-label="Close calculator" onClick={closeCalc}><X aria-hidden="true" /></button>
          </div>
          <MiniCalc />
        </section>
      )}
    </div>
  );
}

function Difficulty({ level }: { level: number }) {
  return (
    <span className="difficulty">
      Difficulty
      <span className="difficulty-ticks" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= level ? 'on' : ''} />)}
      </span>
      <span className="num">{level}/5</span>
    </span>
  );
}

function GuidedSteps({ steps, open, onUnlock }: { steps: string[]; open: number; onUnlock: () => void }) {
  const done = open >= steps.length;
  return (
    <section className="guided">
      <div className="guided-head">
        <h2>Worked steps</h2>
        <span className="num muted">{Math.min(open, steps.length)} / {steps.length}</span>
      </div>
      {open > 0 && (
        <ol className="steps" aria-live="polite">
          {steps.slice(0, open).map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      )}
      {!done && <button className="btn" onClick={onUnlock}>Unlock next step</button>}
    </section>
  );
}

function Review({ question, calculator, correct, confidence, verdictRef }: {
  question: Question;
  calculator: CalculatorId;
  correct: boolean;
  confidence: number;
  verdictRef: RefObject<HTMLDivElement | null>;
}) {
  const { walkthrough } = question;
  const primarySource = question.citation || walkthrough.authority;
  const accepted = question.type === 'fill' ? question.choices.filter((c) => c.isCorrect).map((c) => c.text).join(' or ') : '';
  return (
    <div className="review">
      <div className={`verdict ${correct ? 'right' : 'wrong'}`} ref={verdictRef} tabIndex={-1}>
        {correct ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
        <div>
          <h2>{correct ? 'Correct.' : 'Not quite.'}</h2>
          {accepted && !correct && <p>Accepted answer: <strong className="num">{accepted}</strong></p>}
          <p>{question.explanation}</p>
          {primarySource && (
            <p className="primary-source" data-testid="primary-source">
              <span className="primary-source-label">Primary source:</span>{' '}
              <span className="cite">{primarySource}</span>
            </p>
          )}
        </div>
      </div>
      <section>
        <h2>Governing rule</h2>
        <p>{walkthrough.problemType}</p>
        <p className="cite">{walkthrough.authority}</p>
      </section>
      <section>
        <h2>Step-by-step</h2>
        <ol className="steps">{walkthrough.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
      </section>
      {question.calcProblem && (
        <section>
          <h2>Calculator keystrokes</h2>
          <p className="muted">{CALCULATORS.find((c) => c.id === calculator)?.short}</p>
          <ol className="keystrokes">
            {solutionKeys(calculator, question.calcProblem, question.prompt).map((line, i) => <li key={i}>{line}</li>)}
          </ol>
        </section>
      )}
      <section>
        <h2>Common exam trap</h2>
        <p>{walkthrough.trap}</p>
      </section>
      <p className="muted review-confidence">Confidence recorded: <span className="num">{confidence} / 5</span></p>
    </div>
  );
}
