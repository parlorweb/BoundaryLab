import { useEffect, useMemo, useState } from 'react';
import { AUTHORITIES } from './data/authorities';
import { CALC_DRILLS } from './data/calcDrills';
import { QUESTIONS, RESOURCES, questionsForExam, topicName } from './data/catalog';
import { EXAM_PACKS, TOPICS } from './data/packs';
import { DECISION_TREES } from './data/trees';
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
  swapXY,
  unary,
  type CalcMode,
  type CalcState,
} from './lib/calculator';
import { dueCount, gradeQuestion, missedCount, recordAnswer, selectQuestions } from './lib/engine';
import { CALCULATORS, solutionKeys } from './lib/keystrokes';
import { Storage } from './lib/storage';
import type { AppSettings, CalculatorId, DrillMode, ExamId, Question } from './types';

type Page = 'dashboard' | 'tracks' | 'quiz' | 'session' | 'techniques' | 'calculator' | 'binder' | 'settings';

const NAV: { id: Page; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'tracks', label: 'Exam Tracks' },
  { id: 'quiz', label: 'Quiz Center' },
  { id: 'techniques', label: 'Decision Trees' },
  { id: 'calculator', label: 'Calculator Lab' },
  { id: 'binder', label: 'Binder & Weak Spots' },
  { id: 'settings', label: 'Settings' },
];

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => Storage.getSettings());
  const [page, setPage] = useState<Page>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [session, setSession] = useState<{ mode: DrillMode; examId: ExamId | 'all'; count: number; timed: boolean; topicId?: string } | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.dark ? 'dark' : 'light';
    Storage.saveSettings(settings);
  }, [settings]);

  const examId = settings.selectedExam;
  const refresh = () => setTick((n) => n + 1);

  const start = (mode: DrillMode, count: number, timed = false, topicId?: string) => {
    setSession({ mode, examId, count, timed, topicId });
    setPage('session');
  };

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="logo">BL</div>
          <div>
            <h1>BoundaryLab</h1>
            <p>Licensure learning center</p>
          </div>
        </div>
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`nav-btn ${page === item.id || (page === 'session' && item.id === 'quiz') ? 'active' : ''}`}
            onClick={() => { setPage(item.id); setMenuOpen(false); }}
          >
            {item.label}
          </button>
        ))}
      </aside>
      <div className="main">
        <header className="topbar">
          <div className="row">
            <button className="btn menu-btn" onClick={() => setMenuOpen((v) => !v)}>Menu</button>
            <select
              aria-label="Exam track"
              value={settings.selectedExam}
              onChange={(e) => setSettings({ ...settings, selectedExam: e.target.value as AppSettings['selectedExam'] })}
            >
              <option value="all">All exams</option>
              {EXAM_PACKS.map((p) => <option key={p.id} value={p.id}>{p.fullName}</option>)}
            </select>
          </div>
          <div className="row">
            <select
              aria-label="My Allowed Calculator"
              value={settings.calculator}
              onChange={(e) => setSettings({ ...settings, calculator: e.target.value as CalculatorId })}
            >
              {CALCULATORS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <button className="btn" onClick={() => setSettings({ ...settings, dark: !settings.dark })}>
              {settings.dark ? 'Light' : 'Dark'}
            </button>
          </div>
        </header>
        <div className="content">
          {page === 'dashboard' && <Dashboard examId={examId} onStart={start} onNavigate={setPage} tick={tick} />}
          {page === 'tracks' && <Tracks onStart={start} examId={examId} onPick={(id) => setSettings({ ...settings, selectedExam: id })} />}
          {page === 'quiz' && <QuizCenter onStart={start} />}
          {page === 'session' && session && (
            <Session
              key={`${session.mode}-${session.count}-${tick}`}
              {...session}
              calculator={settings.calculator}
              onExit={() => { setSession(null); setPage('dashboard'); refresh(); }}
            />
          )}
          {page === 'techniques' && <Techniques examId={examId} />}
          {page === 'calculator' && <CalculatorLab calculator={settings.calculator} />}
          {page === 'binder' && <Binder examId={examId} onStart={start} tick={tick} />}
          {page === 'settings' && <Settings settings={settings} onChange={setSettings} />}
        </div>
        <nav className="mobile-nav">
          {NAV.slice(0, 5).map((item) => (
            <button key={item.id} className="btn" onClick={() => setPage(item.id)}>{item.label.split(' ')[0]}</button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function Dashboard({ examId, onStart, onNavigate, tick }: { examId: ExamId | 'all'; onStart: (m: DrillMode, n: number, t?: boolean) => void; onNavigate: (p: Page) => void; tick: number }) {
  const due = dueCount(examId);
  const missed = missedCount(examId);
  const count = questionsForExam(examId).length;
  void tick;
  return (
    <div className="grid">
      <div className="card">
        <p className="pill">Today’s plan</p>
        <h2>Study the weak spots first</h2>
        <p className="muted">Short sessions beat marathon memorizing. Start with a 5-minute drill, then review anything due.</p>
        <div className="row">
          <button className="btn primary" onClick={() => onStart('mcq', 5)}>5-minute Quick Drill</button>
          <button className="btn" onClick={() => onStart('review', 8)}>Review due items ({due})</button>
          <button className="btn" onClick={() => onStart('clinic', 8)}>Mistake Clinic ({missed})</button>
        </div>
      </div>
      <div className="grid cards">
        <div className="card"><h3>{count}</h3><p className="muted">Questions in this track</p></div>
        <div className="card"><h3>{due}</h3><p className="muted">Due for spaced review</p></div>
        <div className="card"><h3>{missed}</h3><p className="muted">Missed, still open</p></div>
      </div>
      <div className="card">
        <h3>Test-day tools</h3>
        <div className="row">
          <button className="btn" onClick={() => onStart('guided', 6)}>Guided walkthroughs</button>
          <button className="btn" onClick={() => onStart('lookup', 6, true)}>Timed lookup</button>
          <button className="btn" onClick={() => onNavigate('techniques')}>Decision trees</button>
          <button className="btn" onClick={() => onNavigate('calculator')}>Calculator lab</button>
        </div>
      </div>
    </div>
  );
}

function Tracks({ examId, onStart, onPick }: { examId: ExamId | 'all'; onStart: (m: DrillMode, n: number, t?: boolean, topic?: string) => void; onPick: (id: ExamId) => void }) {
  return (
    <div className="grid">
      {EXAM_PACKS.map((pack) => (
        <div className="card" key={pack.id}>
          <p className="pill">{pack.openBook ? 'Open book' : 'Closed book'}</p>
          <h2>{pack.fullName}</h2>
          <p className="muted">{pack.description}</p>
          <p>{questionsForExam(pack.id).length} questions · {pack.durationMin} min</p>
          <div className="row">
            <button className="btn primary" onClick={() => { onPick(pack.id); onStart('mcq', 10); }}>Practice {pack.name}</button>
            <button className="btn" onClick={() => { onPick(pack.id); onStart('mock', pack.id === 'or' ? 20 : 25, true); }}>Timed mock</button>
          </div>
          <div className="grid" style={{ marginTop: 12 }}>
            {TOPICS.filter((t) => t.examId === pack.id).map((topic) => (
              <button key={topic.id} className="choice" onClick={() => { onPick(pack.id); onStart('mcq', 8, false, topic.id); }}>
                <strong>{topic.name}</strong>
                <div className="muted">{topic.description}</div>
              </button>
            ))}
          </div>
        </div>
      ))}
      {examId === 'all' && <p className="muted">Pick a track above, or keep All exams selected for mixed review.</p>}
    </div>
  );
}

function QuizCenter({ onStart }: { onStart: (m: DrillMode, n: number, t?: boolean) => void }) {
  const modes: { mode: DrillMode; label: string; count: number; timed?: boolean; blurb: string }[] = [
    { mode: 'mcq', label: 'Multiple Choice', count: 10, blurb: 'Standard exam-style questions with worked solutions.' },
    { mode: 'guided', label: 'Guided Step-by-Step', count: 6, blurb: 'Unlock one hint or step at a time before you answer.' },
    { mode: 'lookup', label: 'Timed Authority Lookup', count: 6, timed: true, blurb: 'Find the ORS, OAR, BLM, or handbook citation fast.' },
    { mode: 'trap', label: 'Trap Spotter', count: 6, blurb: 'Name the mistake people make before you compute.' },
    { mode: 'calc', label: 'Calculator Speed Drill', count: 6, blurb: 'Compute, then check the keystrokes for your calculator.' },
    { mode: 'mock', label: 'Full Timed Mock Exam', count: 20, timed: true, blurb: 'Pacing, flags, and strike-through elimination.' },
    { mode: 'interleaved', label: '15-minute Focused Set', count: 12, blurb: 'Mixed topics so you practice choosing the method.' },
    { mode: 'clinic', label: 'Mistake Clinic', count: 8, blurb: 'Only questions you missed or still find shaky.' },
  ];
  return (
    <div className="grid cards">
      {modes.map((m) => (
        <div className="card" key={m.mode}>
          <h3>{m.label}</h3>
          <p className="muted">{m.blurb}</p>
          <button className="btn primary" onClick={() => onStart(m.mode, m.count, m.timed)}>{m.timed ? 'Start timed' : 'Start'}</button>
        </div>
      ))}
    </div>
  );
}

function Session({ mode, examId, count, timed, topicId, calculator, onExit }: {
  mode: DrillMode; examId: ExamId | 'all'; count: number; timed: boolean; topicId?: string; calculator: CalculatorId; onExit: () => void;
}) {
  const questions = useMemo(() => selectQuestions({ examId, mode, count, topicId }), [examId, mode, count, topicId]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [fill, setFill] = useState('');
  const [struck, setStruck] = useState<string[]>([]);
  const [flagged, setFlagged] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [stepsOpen, setStepsOpen] = useState(mode === 'guided' ? 0 : 99);
  const [confidence, setConfidence] = useState(3);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [seconds, setSeconds] = useState(timed ? (mode === 'mock' ? 45 * 60 : 8 * 60) : 0);
  const [lookupPick, setLookupPick] = useState('');
  const q = questions[index];

  useEffect(() => {
    if (!timed) return;
    const id = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [timed]);

  if (!q) {
    return (
      <div className="card">
        <h2>No questions in this set</h2>
        <button className="btn" onClick={onExit}>Back</button>
      </div>
    );
  }

  if (timed && seconds === 0) {
    return (
      <div className="card">
        <h2>Time is up</h2>
        <p>{score.correct} / {score.total} scored so far.</p>
        <button className="btn primary" onClick={onExit}>Finish</button>
      </div>
    );
  }

  const submit = () => {
    const ok = mode === 'lookup'
      ? lookupPick === (q.lookupAuthorityId || AUTHORITIES.find((a) => q.citation?.includes(a.citation.split(' ')[0]))?.id || '')
        || Boolean(q.citation && AUTHORITIES.find((a) => a.id === lookupPick)?.citation && q.citation.includes(AUTHORITIES.find((a) => a.id === lookupPick)!.citation.split(' ')[0]))
      : gradeQuestion(q, selected, fill);
    const exam = (examId === 'all' ? q.examIds[0] : examId) as ExamId;
    recordAnswer({ question: q, examId: exam, isCorrect: ok, confidence });
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    setRevealed(true);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      onExit();
      return;
    }
    setIndex(index + 1);
    setSelected([]);
    setFill('');
    setStruck([]);
    setRevealed(false);
    setStepsOpen(mode === 'guided' ? 0 : 99);
    setLookupPick('');
  };

  const pace = timed ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : 'Untimed';

  return (
    <div className="grid">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button className="btn" onClick={onExit}>Exit</button>
        <span className="pill">{mode} · {index + 1}/{questions.length} · {pace}</span>
        <button className="btn" onClick={() => setFlagged((f) => f.includes(q.id) ? f.filter((id) => id !== q.id) : [...f, q.id])}>
          {flagged.includes(q.id) ? 'Flagged' : 'Flag'}
        </button>
      </div>
      <div className="progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
      <div className="card">
        <p className="muted">{topicName(q.topicId)} · Read the ask first. Check chains vs feet. Sanity-check signs.</p>
        <h2>{q.prompt}</h2>
        {mode === 'guided' && (
          <div>
            {q.walkthrough.steps.slice(0, stepsOpen).map((step, i) => <p key={`${q.id}-g-${i}`}>{step}</p>)}
            {stepsOpen < q.walkthrough.steps.length && (
              <button className="btn" onClick={() => setStepsOpen(stepsOpen + 1)}>Unlock next step</button>
            )}
          </div>
        )}
        {mode === 'lookup' ? (
          <div>
            <p>Which authority should you open first?</p>
            {AUTHORITIES.filter((a) => examId === 'all' || a.examIds.includes(examId as ExamId) || a.examIds.includes(q.examIds[0])).map((a) => (
              <button key={a.id} className={`choice ${lookupPick === a.id ? 'selected' : ''}`} onClick={() => setLookupPick(a.id)}>
                {a.label} — {a.citation}
              </button>
            ))}
          </div>
        ) : q.type === 'fill' ? (
          <input aria-label="Answer" value={fill} onChange={(e) => setFill(e.target.value)} />
        ) : (
          q.choices.map((choice) => (
            <div key={choice.id} className="row">
              <button
                className={`choice ${selected.includes(choice.id) ? 'selected' : ''} ${struck.includes(choice.id) ? 'struck' : ''} ${revealed && choice.isCorrect ? 'correct' : ''} ${revealed && selected.includes(choice.id) && !choice.isCorrect ? 'wrong' : ''}`}
                onClick={() => {
                  if (revealed) return;
                  if (q.type === 'multi') setSelected((s) => s.includes(choice.id) ? s.filter((id) => id !== choice.id) : [...s, choice.id]);
                  else setSelected([choice.id]);
                }}
              >
                {choice.choiceKey}. {choice.text}
              </button>
              {!revealed && (
                <button className="btn" onClick={() => setStruck((s) => s.includes(choice.id) ? s.filter((id) => id !== choice.id) : [...s, choice.id])}>Strike</button>
              )}
            </div>
          ))
        )}
        {!revealed ? (
          <div className="row">
            <button className="btn primary" onClick={submit} disabled={mode === 'lookup' ? !lookupPick : q.type === 'fill' ? !fill : selected.length === 0}>Submit</button>
            {mode !== 'guided' && <button className="btn" onClick={() => setStepsOpen(1)}>Hint</button>}
          </div>
        ) : (
          <div>
            <p><strong>{gradeQuestion(q, selected, fill) || (mode === 'lookup' && revealed) ? 'Review the walkthrough.' : 'Review the walkthrough.'}</strong></p>
            <p><strong>1. Problem type.</strong> {q.walkthrough.problemType}</p>
            <p><strong>2. Authority.</strong> {q.walkthrough.authority}</p>
            <p><strong>3. Steps.</strong></p>
            <ol>{q.walkthrough.steps.map((step, i) => <li key={`${q.id}-s-${i}`}>{step}</li>)}</ol>
            <p><strong>4. Trap.</strong> {q.walkthrough.trap}</p>
            <p>{q.explanation}</p>
            {q.citation && <p className="pill">{q.citation}</p>}
            <div className="card" style={{ marginTop: 12 }}>
              <strong>Keystrokes for {CALCULATORS.find((c) => c.id === calculator)?.short}</strong>
              <ol>{solutionKeys(calculator, q.calcKind, q.prompt).map((line, i) => <li key={`${q.id}-k-${i}`}>{line}</li>)}</ol>
            </div>
            <label className="row">Confidence
              <input type="range" min={1} max={5} value={confidence} onChange={(e) => setConfidence(Number(e.target.value))} />
              {confidence}
            </label>
            <button className="btn primary" onClick={next}>{index + 1 === questions.length ? 'Finish' : 'Next'}</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Techniques({ examId }: { examId: ExamId | 'all' }) {
  const trees = DECISION_TREES.filter((t) => examId === 'all' || t.examIds.includes(examId));
  const [treeId, setTreeId] = useState(trees[0]?.id);
  const tree = trees.find((t) => t.id === treeId) ?? trees[0];
  const [nodeId, setNodeId] = useState(tree?.startId);
  const node = tree?.nodes.find((n) => n.id === nodeId);
  if (!tree || !node) return <p>No trees for this track.</p>;
  return (
    <div className="grid">
      <div className="row">
        {trees.map((t) => (
          <button key={t.id} className={`btn ${t.id === tree.id ? 'primary' : ''}`} onClick={() => { setTreeId(t.id); setNodeId(t.startId); }}>{t.title}</button>
        ))}
      </div>
      <div className="card tree-node">
        <h2>{tree.title}</h2>
        <p className="muted">{tree.summary}</p>
        <h3>{node.prompt}</h3>
        {node.result && <p>{node.result}</p>}
        <div className="row">
          {node.yes && <button className="btn primary" onClick={() => setNodeId(node.yes!)}>Yes</button>}
          {node.no && <button className="btn" onClick={() => setNodeId(node.no!)}>No</button>}
          <button className="btn" onClick={() => setNodeId(tree.startId)}>Restart</button>
        </div>
      </div>
    </div>
  );
}

function CalculatorLab({ calculator }: { calculator: CalculatorId }) {
  const [mode, setMode] = useState<CalcMode>(calculator === 'hp35s-rpn' ? 'rpn' : 'alg');
  const [calc, setCalc] = useState<CalcState>(() => createCalc(mode));
  const [az, setAz] = useState('40');
  const [dist, setDist] = useState('250');
  const [dN, setDN] = useState('340');
  const [dE, setDE] = useState('-220');
  const [drillIndex, setDrillIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [drillMsg, setDrillMsg] = useState('');
  const drill = CALC_DRILLS[drillIndex];

  const press = (label: string) => {
    if (label === 'C') return setCalc(clearAll(calc));
    if (label === 'ENTER') return setCalc(mode === 'rpn' ? enterRpn(calc) : equalsAlg(calc));
    if (['+', '-', '*', '/'].includes(label)) return setCalc(setOp(calc, label));
    if (label === '+/-') return setCalc(changeSign(calc));
    if (label === 'DMS→DD') return setCalc(unary(calc, 'toDd'));
    if (label === 'DD→DMS') return setCalc(unary(calc, 'toDms'));
    if (['sin', 'cos', 'tan', 'sqrt'].includes(label)) return setCalc(unary(calc, label));
    setCalc(inputDigit(calc, label));
  };

  return (
    <div className="grid">
      <div className="card">
        <h2>Surveying practice calculator</h2>
        <p className="muted">Algebraic and RPN modes, DMS conversion, survey Rec/Pol, and memory. Coaching follows {CALCULATORS.find((c) => c.id === calculator)?.label}.</p>
        <div className="row">
          <button className={`btn ${mode === 'alg' ? 'primary' : ''}`} onClick={() => { setMode('alg'); setCalc(createCalc('alg')); }}>Algebraic</button>
          <button className={`btn ${mode === 'rpn' ? 'primary' : ''}`} onClick={() => { setMode('rpn'); setCalc(createCalc('rpn')); }}>RPN</button>
        </div>
        <div className="display" data-testid="calc-display">{calc.display}</div>
        {mode === 'rpn' && <p className="muted">Stack Y {calc.stack[1]} · Z {calc.stack[2]} · T {calc.stack[3]} · M {calc.memory}</p>}
        <div className="calc">
          {['7', '8', '9', '/', 'C', '4', '5', '6', '*', 'sqrt', '1', '2', '3', '-', 'sin', '0', '.', '+/-', '+', 'cos', 'DMS→DD', 'DD→DMS', 'tan', 'ENTER', 'STO'].map((k) => (
            <button key={k} onClick={() => k === 'STO' ? setCalc(memStore(calc)) : press(k)}>{k}</button>
          ))}
        </div>
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn" onClick={() => setCalc(memRecall(calc))}>RCL</button>
          <button className="btn" onClick={() => setCalc(swapXY(calc))}>x↔y</button>
          <button className="btn" onClick={() => setCalc(rollDown(calc))}>R↓</button>
          <button className="btn" onClick={() => setCalc(dropX(calc))}>Drop</button>
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <input aria-label="Azimuth" value={az} onChange={(e) => setAz(e.target.value)} />
          <input aria-label="Distance" value={dist} onChange={(e) => setDist(e.target.value)} />
          <button className="btn" onClick={() => setCalc(recSurvey(calc, Number(az), Number(dist)))}>Rec</button>
        </div>
        {calc.lastRec && <p>ΔN {calc.lastRec.lat.toFixed(3)} · ΔE {calc.lastRec.dep.toFixed(3)}</p>}
        <div className="row">
          <input aria-label="Delta N" value={dN} onChange={(e) => setDN(e.target.value)} />
          <input aria-label="Delta E" value={dE} onChange={(e) => setDE(e.target.value)} />
          <button className="btn" onClick={() => setCalc(polSurvey(calc, Number(dN), Number(dE)))}>Pol</button>
        </div>
        {calc.lastPol && <p>Distance {calc.lastPol.distance.toFixed(3)} · Azimuth {calc.lastPol.azimuth.toFixed(4)}°</p>}
      </div>
      <div className="card">
        <h3>{drill.title}</h3>
        <p>{drill.prompt}</p>
        <input aria-label="Drill answer" value={guess} onChange={(e) => setGuess(e.target.value)} />
        <button className="btn primary" onClick={() => {
          const ok = Math.abs(Number(guess) - drill.answer) <= drill.tolerance;
          setDrillMsg(ok ? 'Correct.' : `Not yet. ${drill.explanation}`);
        }}>Check</button>
        <p>{drillMsg}</p>
        <ol>{solutionKeys(calculator, drill.kind, drill.prompt).map((line, i) => <li key={`${drill.id}-${i}`}>{line}</li>)}</ol>
        <button className="btn" onClick={() => { setDrillIndex((drillIndex + 1) % CALC_DRILLS.length); setGuess(''); setDrillMsg(''); }}>Next drill</button>
      </div>
    </div>
  );
}

function Binder({ examId, onStart, tick }: { examId: ExamId | 'all'; onStart: (m: DrillMode, n: number, t?: boolean) => void; tick: number }) {
  const [binder, setBinder] = useState(() => Storage.getBinder());
  const progress = Storage.getProgress();
  void tick;
  const weak = Object.values(progress).filter((p) => p.missed && (examId === 'all' || p.examId === examId));
  return (
    <div className="grid">
      <div className="card">
        <h2>My Binder Crosswalk</h2>
        <p className="muted">Record the physical binder and tab you will actually grab on exam day.</p>
        {AUTHORITIES.filter((a) => examId === 'all' || a.examIds.includes(examId as ExamId)).map((a) => {
          const entry = binder[a.id] ?? { authorityId: a.id, binder: '', tab: '', notes: '' };
          return (
            <div key={a.id} className="card" style={{ marginBottom: 8 }}>
              <strong>{a.label}</strong>
              <p className="muted">{a.where}</p>
              <div className="row">
                <input aria-label={`${a.id}-binder`} placeholder="Binder" value={entry.binder} onChange={(e) => {
                  const next = { ...binder, [a.id]: { ...entry, binder: e.target.value } };
                  setBinder(next); Storage.saveBinder(next);
                }} />
                <input aria-label={`${a.id}-tab`} placeholder="Tab" value={entry.tab} onChange={(e) => {
                  const next = { ...binder, [a.id]: { ...entry, tab: e.target.value } };
                  setBinder(next); Storage.saveBinder(next);
                }} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="card">
        <h2>Weak spots</h2>
        <p>{weak.length} open misses</p>
        <button className="btn primary" onClick={() => onStart('clinic', 8)}>Open Mistake Clinic</button>
        <ul>
          {weak.slice(0, 8).map((p) => {
            const q = QUESTIONS.find((item) => item.id === p.questionId);
            return <li key={p.questionId}>{q?.prompt ?? p.questionId}</li>;
          })}
        </ul>
      </div>
      <div className="card">
        <h3>Reference shelf</h3>
        {RESOURCES.slice(0, 8).map((r) => <p key={r.id}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></p>)}
      </div>
    </div>
  );
}

function Settings({ settings, onChange }: { settings: AppSettings; onChange: (s: AppSettings) => void }) {
  return (
    <div className="card">
      <h2>Settings</h2>
      <label>Display name
        <input value={settings.displayName} onChange={(e) => onChange({ ...settings, displayName: e.target.value })} />
      </label>
      <p className="muted">Progress stays in this browser. No account is required.</p>
    </div>
  );
}
