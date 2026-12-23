import { useEffect, useMemo, useState } from 'react';
import type { AppSettings, CalculatorId, DrillMode, ExamFilter, Question, User } from './types';
import { EXAMS, QUESTIONS, RESOURCES, TIPS, TOPICS } from './data/catalog';
import { TREES } from './data/trees';
import { AUTHORITIES } from './data/authorities';
import { Storage } from './lib/storage';
import { buildQueue, dueCount, gradeQuestion, questionsForExam, recordAnswer, shuffle, topicAccuracy } from './lib/engine';
import { calculatorName, curveKeys, dmsToDdKeys, inverseKeys, proportionKeys, recKeys } from './lib/keystrokes';
import {
  clearAll, createCalc, decimalToDms, dmsToDecimal, enter, equals, inputDigit, inputDot, operate,
  recallMem, storeMem, surveyPol, surveyRec, unary, type CalcState,
} from './lib/calculatorEngine';
import { formatDms, horizontalCurve, inverse, polarToRect, round } from './lib/math';

type Page =
  | 'dashboard' | 'tracks' | 'quiz' | 'session' | 'learn' | 'calc' | 'binder'
  | 'flash' | 'tf' | 'sections' | 'converter' | 'resources' | 'history';

const NAV: Array<{ id: Page; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'tracks', label: 'Exam Tracks' },
  { id: 'quiz', label: 'Quiz & Mock Exam' },
  { id: 'learn', label: 'Techniques & Trees' },
  { id: 'calc', label: 'Calculator Lab' },
  { id: 'binder', label: 'Binder & Weak Spots' },
  { id: 'resources', label: 'Resources' },
  { id: 'history', label: 'History' },
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<AppSettings>(Storage.getSettings());
  const [page, setPage] = useState<Page>('dashboard');
  const [sideOpen, setSideOpen] = useState(false);
  const [session, setSession] = useState<{ mode: DrillMode; topicId?: string; count: number; timed?: boolean; minutes?: number } | null>(null);

  useEffect(() => {
    setUser(Storage.getUser());
    setSettings(Storage.getSettings());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.dark ? 'dark' : 'light';
    Storage.setSettings(settings);
  }, [settings]);

  const start = (mode: DrillMode, count: number, topicId?: string, timed?: boolean, minutes?: number) => {
    setSession({ mode, count, topicId, timed, minutes });
    setPage('session');
  };

  if (!user) {
    return <Login onLogin={(u) => { Storage.setUser(u); setUser(u); }} />;
  }

  return (
    <div className="app">
      {sideOpen && <div className="backdrop" onClick={() => setSideOpen(false)} />}
      <aside className={`sidebar ${sideOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="logo">BL</div>
          <div>
            <strong>BoundaryLab</strong>
            <div className="tiny">Licensure learning center</div>
          </div>
          <button className="btn mobile-only" onClick={() => setSideOpen(false)}>Close</button>
        </div>
        <div className="exam-pills row" style={{ padding: '0 12px 8px' }}>
          {EXAMS.map((e) => (
            <button key={e.id} className={settings.examId === e.id ? 'active' : ''} style={{ width: 'auto' }} onClick={() => setSettings({ ...settings, examId: e.id })}>
              {e.name}
            </button>
          ))}
        </div>
        <nav className="nav">
          {NAV.map((n) => (
            <button key={n.id} className={page === n.id || (page === 'session' && n.id === 'quiz') ? 'active' : ''} onClick={() => { setPage(n.id); setSideOpen(false); }}>
              {n.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
          <label className="tiny">My allowed calculator</label>
          <select value={settings.calculator} onChange={(e) => setSettings({ ...settings, calculator: e.target.value as CalculatorId })} style={{ width: '100%', marginTop: 6 }}>
            <option value="hp35s-rpn">HP 35s RPN</option>
            <option value="hp35s-alg">HP 35s Algebraic</option>
            <option value="casio">Casio fx-115/991 ES Plus</option>
            <option value="ti36x">TI-36X Pro</option>
          </select>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn" onClick={() => setSettings({ ...settings, dark: !settings.dark })}>{settings.dark ? 'Light' : 'Dark'}</button>
            <button className="btn" onClick={() => { Storage.setUser(null); setUser(null); }}>Sign out</button>
          </div>
        </div>
      </aside>
      <div className="main">
        <header className="topbar">
          <button className="btn mobile-only" onClick={() => setSideOpen(true)}>Menu</button>
          <span className="pill">{EXAMS.find((e) => e.id === settings.examId)?.fullName}</span>
          <span className="tiny">{user.displayName} · {calculatorName(settings.calculator)}</span>
        </header>
        <div className="content">
          {page === 'dashboard' && <Dashboard user={user} settings={settings} onStart={start} onPage={setPage} />}
          {page === 'tracks' && <Tracks settings={settings} onStart={start} />}
          {page === 'quiz' && <QuizCenter onStart={start} onPage={setPage} />}
          {page === 'session' && session && <Session user={user} settings={settings} session={session} onExit={() => { setSession(null); setPage('dashboard'); }} />}
          {page === 'learn' && <Learn settings={settings} />}
          {page === 'calc' && <CalcLab settings={settings} />}
          {page === 'binder' && <Binder user={user} settings={settings} onStart={start} />}
          {page === 'flash' && <Flash settings={settings} />}
          {page === 'tf' && <TrueFalse settings={settings} />}
          {page === 'sections' && <SectionGame />}
          {page === 'converter' && <Converter />}
          {page === 'resources' && <Resources settings={settings} />}
          {page === 'history' && <History user={user} />}
        </div>
      </div>
    </div>
  );
}

function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [name, setName] = useState('');
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20 }}>
      <div className="card" style={{ width: 380 }}>
        <div className="logo" style={{ marginBottom: 12 }}>BL</div>
        <h1>BoundaryLab</h1>
        <p className="muted">FS · PS · Oregon PLS — built for working surveyors who hate memorizing.</p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={{ width: '100%', margin: '12px 0' }}
          onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) onLogin({ id: 'user-' + name.trim().toLowerCase().replace(/\s+/g, '-'), displayName: name.trim() }); }} />
        <button className="btn primary" style={{ width: '100%' }} onClick={() => {
          if (!name.trim()) return;
          const id = 'user-' + name.trim().toLowerCase().replace(/\s+/g, '-');
          onLogin({ id, displayName: name.trim() });
        }}>Start studying</button>
        {!name.trim() && <p className="tiny">Enter a name so progress can be saved on this device.</p>}
        <button className="btn" style={{ width: '100%', marginTop: 8 }} onClick={() => onLogin({ id: 'guest', displayName: 'Guest', isGuest: true })}>Continue as guest</button>
      </div>
    </div>
  );
}

function Dashboard({ user, settings, onStart, onPage }: { user: User; settings: AppSettings; onStart: Function; onPage: (p: Page) => void }) {
  const pool = questionsForExam(settings.examId, settings.difficulty);
  const answers = Storage.getAnswers(user.id);
  const acc = answers.length ? Math.round(100 * answers.filter((a) => a.isCorrect).length / answers.length) : 0;
  const due = dueCount(user.id);
  const missed = Storage.getMissed(user.id).filter((m) => !m.cleared).length;
  const tip = TIPS[new Date().getDate() % TIPS.length];
  return (
    <div className="grid">
      <div className="card">
        <p className="tiny">Today</p>
        <h2>Welcome back, {user.displayName}</h2>
        <p className="muted">{pool.length} questions in this track. Review due items first, then drill weak syllabus areas.</p>
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn primary" onClick={() => onStart('review', 10)}>Daily review ({due} due)</button>
          <button className="btn" onClick={() => onStart('mcq', 5)}>5-minute Quick Drill</button>
          <button className="btn" onClick={() => onStart('clinic', 10)}>Mistake Clinic</button>
        </div>
      </div>
      <div className="grid stats">
        <Stat label="Accuracy" value={answers.length ? `${acc}%` : '—'} />
        <Stat label="Due" value={String(due)} />
        <Stat label="Missed" value={String(missed)} />
        <Stat label="Bank" value={String(pool.length)} />
      </div>
      <div className="card">
        <h3>Syllabus proficiency</h3>
        {TOPICS.filter((t) => settings.examId === 'all' || t.examIds.includes(settings.examId)).map((t) => {
          const a = topicAccuracy(user.id, t.id);
          return (
            <div key={t.id} style={{ marginBottom: 10, cursor: 'pointer' }} onClick={() => onStart('mcq', 10, t.id)}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span>{t.name}{t.weight ? ` · ${t.weight}%` : ''}</span>
                <span className="tiny">{a.attempts ? `${Math.round(a.accuracy * 100)}%` : '—'}</span>
              </div>
              <div className="bar"><span style={{ width: `${a.accuracy * 100}%` }} /></div>
            </div>
          );
        })}
      </div>
      <div className="card">
        <p className="tiny">{tip.category}</p>
        <p>{tip.text}</p>
        <div className="row">
          <button className="btn" onClick={() => onPage('learn')}>Decision trees</button>
          <button className="btn" onClick={() => onPage('calc')}>Calculator lab</button>
          <button className="btn" onClick={() => onPage('binder')}>Binder crosswalk</button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="card"><div style={{ fontSize: 24, fontFamily: 'var(--font-display)' }}>{value}</div><div className="tiny">{label}</div></div>;
}

function Tracks({ settings, onStart }: { settings: AppSettings; onStart: Function }) {
  return (
    <div className="grid">
      {EXAMS.filter((e) => e.id !== 'all' && (settings.examId === 'all' || settings.examId === e.id)).map((exam) => (
        <div className="card" key={exam.id}>
          <h2>{exam.fullName}</h2>
          <p className="muted">{exam.description}</p>
          <p className="tiny">{exam.format} · {exam.handbook}</p>
          <div className="grid cards" style={{ marginTop: 12 }}>
            {TOPICS.filter((t) => t.examIds.includes(exam.id as 'fs' | 'ps' | 'or')).map((t) => (
              <button key={t.id} className="card" style={{ textAlign: 'left' }} onClick={() => onStart('mcq', 10, t.id)}>
                <strong>{t.name}</strong>
                <div className="tiny">{QUESTIONS.filter((q) => q.topicId === t.id).length} questions</div>
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className="tiny">Current filter: {settings.examId}. Additional state modules can be added as new exam tracks later.</p>
    </div>
  );
}

function QuizCenter({ onStart, onPage }: { onStart: Function; onPage: (p: Page) => void }) {
  return (
    <div className="grid cards">
      {[
        ['5-minute Quick Drill', '5 questions, untimed', () => onStart('mcq', 5)],
        ['15-minute Focused Set', '12 interleaved questions', () => onStart('interleaved', 12)],
        ['Guided step-by-step', 'Unlock hints one at a time', () => onStart('guided', 8)],
        ['Timed authority lookup', 'Find the ORS/BLM/OCRS cite', () => onStart('lookup', 8, undefined, true, 8)],
        ['Trap spotter', 'Why people miss the item', () => onStart('trap', 8)],
        ['Calculator speed drill', 'Exam computations', () => onStart('calc', 8)],
        ['Full timed mock', '30 questions, exam pacing', () => onStart('mock', 30, undefined, true, 45)],
        ['Mistake Clinic', 'Missed and weak areas', () => onStart('clinic', 12)],
        ['Spaced review', 'SM-2 due queue', () => onStart('review', 10)],
        ['Flash cards', 'Keep the old review mode', () => onPage('flash')],
        ['True / False', 'Quick checks', () => onPage('tf')],
        ['Section grid', 'PLSS speed drill', () => onPage('sections')],
      ].map(([title, desc, fn]) => (
        <button key={String(title)} className="card" style={{ textAlign: 'left' }} onClick={fn as () => void}>
          <strong>{title as string}</strong>
          <div className="tiny">{desc as string}</div>
        </button>
      ))}
    </div>
  );
}

function Session({ user, settings, session, onExit }: { user: User; settings: AppSettings; session: { mode: DrillMode; topicId?: string; count: number; timed?: boolean; minutes?: number }; onExit: () => void }) {
  const questions = useMemo(() => buildQueue({ userId: user.id, examId: settings.examId, mode: session.mode, topicId: session.topicId, count: session.count, maxDifficulty: settings.difficulty }), []);
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<string[]>([]);
  const [fill, setFill] = useState('');
  const [done, setDone] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);
  const [hintStep, setHintStep] = useState(0);
  const [struck, setStruck] = useState<string[]>([]);
  const [flagged, setFlagged] = useState<string[]>([]);
  const [confidence, setConfidence] = useState(3);
  const [score, setScore] = useState({ c: 0, t: 0 });
  const [left, setLeft] = useState((session.minutes || 0) * 60);
  const q = questions[i];
  const mock = session.mode === 'mock';

  useEffect(() => {
    if (!session.timed) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [session.timed]);

  if (questions.length === 0) return <div className="card"><p>No questions in this set.</p><button className="btn" onClick={onExit}>Back</button></div>;
  if (i >= questions.length || (session.timed && left === 0 && session.minutes)) {
    return (
      <div className="card">
        <h2>Session complete</h2>
        <p>{score.c}/{score.t} correct</p>
        <button className="btn primary" onClick={onExit}>Dashboard</button>
      </div>
    );
  }

  const submit = () => {
    const correct = gradeQuestion(q, sel, fill);
    setOk(correct);
    setDone(true);
    setScore((s) => ({ c: s.c + (correct ? 1 : 0), t: s.t + 1 }));
    recordAnswer({ userId: user.id, question: q, isCorrect: correct, confidence, mode: session.mode });
  };

  const next = () => {
    setI(i + 1); setSel([]); setFill(''); setDone(false); setOk(null); setHintStep(0); setStruck([]); setConfidence(3);
  };

  const wt = q.walkthrough!;
  const showWalk = done || session.mode === 'guided';
  const keys = q.calcKind === 'curve' ? curveKeys(settings.calculator, 500, 40)
    : q.calcKind === 'inverse' ? inverseKeys(settings.calculator, 5000, 10000, 4780, 10340)
    : q.calcKind === 'latdep' ? recKeys(settings.calculator, 28, 356.2)
    : q.calcKind === 'proportion' ? proportionKeys(settings.calculator, 1320, 5280, 5291.42)
    : q.calcKind === 'dms' ? dmsToDdKeys(settings.calculator, 47, 15, 30)
    : null;

  return (
    <div className="grid">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button className="btn" onClick={onExit}>Exit</button>
        <span className="tiny">{i + 1}/{questions.length} · {session.mode}{session.timed ? ` · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : ''}</span>
        <button className="btn" onClick={() => setFlagged((f) => f.includes(q.id) ? f.filter((x) => x !== q.id) : [...f, q.id])}>{flagged.includes(q.id) ? 'Flagged' : 'Flag'}</button>
      </div>
      {session.timed && <div className="tiny">Pacing: {Math.round(((i + 1) / questions.length) * 100)}% through · target ~{session.minutes} min</div>}
      <div className="card">
        <div className="row"><span className="pill">{TOPICS.find((t) => t.id === q.topicId)?.name}</span>{q.citation && <span className="pill">{q.citation}</span>}</div>
        <p style={{ fontSize: 18, fontWeight: 700 }}>{q.prompt}</p>
        {session.mode === 'lookup' && <p className="muted">Find the authority in your binder before you answer. Then pick the citation.</p>}
        {q.type === 'fill' ? (
          <input value={fill} onChange={(e) => setFill(e.target.value)} disabled={done} style={{ width: '100%' }} />
        ) : q.choices.map((c) => (
          <button key={c.id} className={`choice ${sel.includes(c.id) ? 'sel' : ''} ${done && c.isCorrect ? 'ok' : ''} ${struck.includes(c.id) ? 'struck' : ''}`}
            onClick={() => !done && setSel(q.type === 'multi' ? (sel.includes(c.id) ? sel.filter((x) => x !== c.id) : [...sel, c.id]) : [c.id])}
            onContextMenu={(e) => { e.preventDefault(); setStruck((s) => s.includes(c.id) ? s.filter((x) => x !== c.id) : [...s, c.id]); }}>
            {c.choiceKey}. {c.text}
          </button>
        ))}
        <p className="tiny">Right-click a choice to strike it through. Confidence:</p>
        <div className="row">{[1, 2, 3, 4, 5].map((n) => <button key={n} className={`btn ${confidence === n ? 'primary' : ''}`} onClick={() => setConfidence(n)}>{n}</button>)}</div>
        <div className="row" style={{ marginTop: 12 }}>
          {!done && <button className="btn primary" onClick={submit} disabled={q.type === 'fill' ? !fill : sel.length === 0}>Submit</button>}
          {done && <button className="btn primary" onClick={next}>{i + 1 === questions.length ? 'Finish' : 'Next'}</button>}
          {session.mode === 'guided' && hintStep < 4 && <button className="btn" onClick={() => setHintStep(hintStep + 1)}>Unlock step {hintStep + 1}</button>}
        </div>
      </div>
      {session.mode === 'guided' && hintStep > 0 && (
        <div className="card">
          {hintStep >= 1 && <p><strong>1. Problem type:</strong> {wt.problemType}</p>}
          {hintStep >= 2 && <p><strong>2. Governing rule:</strong> {wt.governing}</p>}
          {hintStep >= 3 && <p><strong>3. Steps:</strong> {wt.steps.join(' → ')}</p>}
          {hintStep >= 4 && <p><strong>4. Trap:</strong> {wt.trap}</p>}
        </div>
      )}
      {done && (
        <div className="card">
          <h3>{ok ? 'Correct' : 'Incorrect'}</h3>
          {showWalk && (
            <>
              <p><strong>Identify:</strong> {wt.problemType}</p>
              <p><strong>Authority / formula:</strong> {wt.governing}</p>
              <ol>{wt.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              {wt.sanityCheck && <p><strong>Sanity check:</strong> {wt.sanityCheck}</p>}
              <p><strong>Exam trap:</strong> {wt.trap}</p>
            </>
          )}
          <p className="muted">{q.explanation}</p>
          {keys && (
            <div>
              <p className="tiny">{calculatorName(settings.calculator)} keystrokes</p>
              <ol>{keys.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              <p>Result: {keys.result}</p>
            </div>
          )}
          {mock && <p className="tiny">Strategy: read the ask first, check units, sanity-check signs.</p>}
        </div>
      )}
    </div>
  );
}

function Learn({ settings }: { settings: AppSettings }) {
  const trees = TREES.filter((t) => settings.examId === 'all' || t.examIds.includes(settings.examId as 'fs' | 'ps' | 'or'));
  const [id, setId] = useState(trees[0]?.id);
  const tree = trees.find((t) => t.id === id) || trees[0];
  const [nodeId, setNodeId] = useState(tree?.startId);
  const node = tree?.nodes.find((n) => n.id === nodeId);
  return (
    <div className="grid">
      <h2>Learning techniques & decision trees</h2>
      <p className="muted">Walk the tree instead of memorizing a wall of text. Pair this with guided quizzes and the mistake clinic.</p>
      <div className="row">{trees.map((t) => <button key={t.id} className={`btn ${tree?.id === t.id ? 'primary' : ''}`} onClick={() => { setId(t.id); setNodeId(t.startId); }}>{t.title}</button>)}</div>
      {tree && node && (
        <div className="card">
          <h3>{tree.title}</h3>
          <p className="muted">{tree.summary}</p>
          <p style={{ fontSize: 18 }}>{node.prompt}</p>
          {node.result && <p><strong>{node.result}</strong></p>}
          <div className="row">
            {node.yes && <button className="btn primary" onClick={() => setNodeId(node.yes!)}>Yes</button>}
            {node.no && <button className="btn" onClick={() => setNodeId(node.no!)}>No</button>}
            <button className="btn" onClick={() => setNodeId(tree.startId)}>Restart</button>
          </div>
        </div>
      )}
    </div>
  );
}

function CalcLab({ settings }: { settings: AppSettings }) {
  const [mode, setMode] = useState<'rpn' | 'alg'>(settings.calculator === 'hp35s-rpn' ? 'rpn' : 'alg');
  const [calc, setCalc] = useState<CalcState>(createCalc(mode));
  const [drill, setDrill] = useState(0);
  const drills = [
    { title: 'DMS ↔ DD', prompt: 'Convert 47°15\'30" to decimal degrees.', answer: '47.25833' },
    { title: 'Lat/Dep', prompt: 'N 28° E, 356.20 ft. ΔN?', answer: String(round(polarToRect(28, 356.2).dN, 2)) },
    { title: 'Inverse', prompt: 'N 5000, E 10000 to N 4780, E 10340. Distance?', answer: String(round(inverse(5000, 10000, 4780, 10340).distance, 2)) },
    { title: 'Curve T', prompt: 'R=500, Δ=40°. Tangent?', answer: String(round(horizontalCurve(500, 40).T, 2)) },
    { title: 'Proportion', prompt: 'Record 1320 of 5280; measured 5291.42. Restored?', answer: String(round(1320 * 5291.42 / 5280, 2)) },
    { title: 'CSF', prompt: 'Grid 1000.00, CSF 0.99980. Ground?', answer: String(round(1000 / 0.9998, 2)) },
  ];
  const [guess, setGuess] = useState('');
  const [msg, setMsg] = useState('');
  const press = (fn: () => CalcState) => setCalc(fn());
  return (
    <div className="calc-layout">
      <div>
        <div className="row">
          <button className={`btn ${mode === 'rpn' ? 'primary' : ''}`} onClick={() => { setMode('rpn'); setCalc(createCalc('rpn')); }}>RPN</button>
          <button className={`btn ${mode === 'alg' ? 'primary' : ''}`} onClick={() => { setMode('alg'); setCalc(createCalc('alg')); }}>Algebraic</button>
        </div>
        <div className="calc" style={{ marginTop: 8 }}>
          <div className="screen">
            <div className="tiny">{mode.toUpperCase()} · {calc.angleMode.toUpperCase()}</div>
            <div style={{ fontSize: 22 }}>{calc.display}</div>
            {mode === 'rpn' && <div className="tiny">Y {round(calc.entering ? calc.stack[0] : calc.stack[1], 4)} · Z {round(calc.entering ? calc.stack[1] : calc.stack[2], 4)}</div>}
          </div>
          <div className="keys">
            {['7', '8', '9', '/'].map((k) => <button key={k} onClick={() => k === '/' ? press(() => operate(calc, '/')) : press(() => inputDigit(calc, k))}>{k}</button>)}
            {['4', '5', '6', '*'].map((k) => <button key={k} onClick={() => k === '*' ? press(() => operate(calc, '*')) : press(() => inputDigit(calc, k))}>{k}</button>)}
            {['1', '2', '3', '-'].map((k) => <button key={k} onClick={() => k === '-' ? press(() => operate(calc, '-')) : press(() => inputDigit(calc, k))}>{k}</button>)}
            <button onClick={() => press(() => inputDigit(calc, '0'))}>0</button>
            <button onClick={() => press(() => inputDot(calc))}>.</button>
            <button onClick={() => press(() => unary(calc, 'chs'))}>+/-</button>
            <button onClick={() => press(() => operate(calc, '+'))}>+</button>
            <button onClick={() => press(() => enter(calc))}>ENTER</button>
            <button onClick={() => press(() => equals(calc))}>=</button>
            <button onClick={() => press(() => unary(calc, 'sin'))}>SIN</button>
            <button onClick={() => press(() => unary(calc, 'cos'))}>COS</button>
            <button onClick={() => press(() => unary(calc, 'tan'))}>TAN</button>
            <button onClick={() => press(() => unary(calc, 'sqrt'))}>√</button>
            <button onClick={() => press(() => dmsToDecimal(calc))}>→HR</button>
            <button onClick={() => press(() => decimalToDms(calc))}>→HMS</button>
            <button onClick={() => press(() => surveyRec(calc))}>REC</button>
            <button onClick={() => press(() => surveyPol(calc))}>POL</button>
            <button onClick={() => press(() => storeMem(calc, 'M'))}>STO</button>
            <button onClick={() => press(() => recallMem(calc, 'M'))}>RCL</button>
            <button onClick={() => press(() => clearAll(calc))}>CLR</button>
          </div>
        </div>
        <p className="tiny">Survey REC/POL: in RPN, enter azimuth (or ΔN) then distance (or ΔE). REC uses survey convention, clockwise from north.</p>
      </div>
      <div className="card">
        <h3>Calculator speed drill</h3>
        <p className="muted">{drills[drill].title}: {drills[drill].prompt}</p>
        <input value={guess} onChange={(e) => setGuess(e.target.value)} />
        <button className="btn primary" onClick={() => setMsg(Math.abs(Number(guess) - Number(drills[drill].answer)) < 0.05 ? 'Correct' : `Not yet. Expected ${drills[drill].answer}`)}>Check</button>
        <button className="btn" onClick={() => { setDrill((drill + 1) % drills.length); setGuess(''); setMsg(''); }}>Next drill</button>
        {msg && <p>{msg}</p>}
        <h3>Keystroke coaching · {mode === 'rpn' ? 'HP 35s (RPN)' : calculatorName(settings.calculator === 'hp35s-rpn' ? 'hp35s-alg' : settings.calculator)}</h3>
        <ol>{recKeys(mode === 'rpn' ? 'hp35s-rpn' : (settings.calculator === 'hp35s-rpn' ? 'hp35s-alg' : settings.calculator), 28, 356.2).steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <p>Inverse example: {formatDms(inverse(5000, 10000, 4780, 10340).azimuth)}</p>
      </div>
    </div>
  );
}

function Binder({ user, settings, onStart }: { user: User; settings: AppSettings; onStart: Function }) {
  const [entries, setEntries] = useState(Storage.getBinder(user.id));
  const save = (authorityId: string, field: 'binder' | 'tab' | 'notes', value: string) => {
    const next = [...entries];
    let row = next.find((e) => e.authorityId === authorityId);
    if (!row) { row = { authorityId, binder: '', tab: '', notes: '' }; next.push(row); }
    row[field] = value;
    setEntries(next);
    Storage.setBinder(user.id, next);
  };
  const weak = TOPICS.filter((t) => settings.examId === 'all' || t.examIds.includes(settings.examId as 'fs' | 'ps' | 'or'))
    .map((t) => ({ t, a: topicAccuracy(user.id, t.id) }))
    .filter((x) => x.a.attempts === 0 || x.a.accuracy < 0.7);
  return (
    <div className="grid">
      <div className="card">
        <h2>My Binder Crosswalk</h2>
        <p className="muted">Record the physical binder and tab for each authority. Then run timed lookup drills.</p>
        <button className="btn primary" onClick={() => onStart('lookup', 8, undefined, true, 8)}>Timed Find the Authority</button>
      </div>
      {AUTHORITIES.filter((a) => settings.examId === 'all' || a.examIds.includes(settings.examId as 'fs' | 'ps' | 'or')).map((a) => {
        const row = entries.find((e) => e.authorityId === a.id);
        return (
          <div className="card" key={a.id}>
            <strong>{a.label}</strong> <span className="pill">{a.citation}</span>
            <p className="tiny">{a.where}</p>
            <p className="muted">{a.summary}</p>
            <div className="row">
              <input placeholder="Binder" value={row?.binder || ''} onChange={(e) => save(a.id, 'binder', e.target.value)} />
              <input placeholder="Tab" value={row?.tab || ''} onChange={(e) => save(a.id, 'tab', e.target.value)} />
              <input placeholder="Notes" value={row?.notes || ''} onChange={(e) => save(a.id, 'notes', e.target.value)} style={{ flex: 1 }} />
            </div>
          </div>
        );
      })}
      <div className="card">
        <h3>Weak spots</h3>
        {weak.map(({ t, a }) => <p key={t.id}>{t.name}: {a.attempts ? `${Math.round(a.accuracy * 100)}%` : 'not started'}</p>)}
        <button className="btn" onClick={() => onStart('clinic', 10)}>Open Mistake Clinic</button>
      </div>
    </div>
  );
}

function Flash({ settings }: { settings: AppSettings }) {
  const qs = questionsForExam(settings.examId);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const q = qs[i % qs.length];
  const ans = q.choices.find((c) => c.isCorrect)?.text;
  return (
    <div className="card" onClick={() => setFlip(!flip)} style={{ minHeight: 220 }}>
      <h2>Flash cards</h2>
      <p>{flip ? ans : q.prompt}</p>
      {flip && <p className="muted">{q.explanation}</p>}
      <div className="row">
        <button className="btn" onClick={(e) => { e.stopPropagation(); setI(Math.max(0, i - 1)); setFlip(false); }}>Prev</button>
        <button className="btn" onClick={(e) => { e.stopPropagation(); setI(i + 1); setFlip(false); }}>Next</button>
      </div>
    </div>
  );
}

function TrueFalse({ settings }: { settings: AppSettings }) {
  const qs = questionsForExam(settings.examId).filter((q) => q.choices.length >= 2);
  const [i, setI] = useState(0);
  const q = qs[i % qs.length];
  const correct = q.choices.find((c) => c.isCorrect)!;
  const wrong = q.choices.find((c) => !c.isCorrect)!;
  const isTrue = i % 2 === 0;
  const statement = `${q.prompt.replace(/\?$/, '')} — ${isTrue ? correct.text : wrong.text}`;
  const [ans, setAns] = useState<boolean | null>(null);
  return (
    <div className="card">
      <h2>True / False</h2>
      <p>{statement}</p>
      {ans === null ? (
        <div className="row">
          <button className="btn primary" onClick={() => setAns(true)}>True</button>
          <button className="btn" onClick={() => setAns(false)}>False</button>
        </div>
      ) : (
        <div>
          <p>{ans === isTrue ? 'Correct' : 'Incorrect'} — statement is {isTrue ? 'TRUE' : 'FALSE'}.</p>
          <button className="btn" onClick={() => { setI(i + 1); setAns(null); }}>Next</button>
        </div>
      )}
    </div>
  );
}

function SectionGame() {
  const grid = [6, 5, 4, 3, 2, 1, 7, 8, 9, 10, 11, 12, 18, 17, 16, 15, 14, 13, 19, 20, 21, 22, 23, 24, 30, 29, 28, 27, 26, 25, 31, 32, 33, 34, 35, 36];
  const [target, setTarget] = useState(1);
  const [found, setFound] = useState<number[]>([]);
  return (
    <div className="card">
      <h2>Section grid</h2>
      <p>Find section {target}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 48px)', gap: 4 }}>
        {grid.map((n) => (
          <button key={n} className="btn" disabled={found.includes(n)} onClick={() => {
            if (n === target) {
              const next = [...found, n];
              setFound(next);
              const remain = grid.filter((x) => !next.includes(x));
              if (remain.length) setTarget(remain[Math.floor(Math.random() * remain.length)]);
            }
          }}>{n}</button>
        ))}
      </div>
    </div>
  );
}

function Converter() {
  const [val, setVal] = useState('1');
  const chains = Number(val) || 0;
  return (
    <div className="card">
      <h2>Unit converter</h2>
      <input value={val} onChange={(e) => setVal(e.target.value)} /> chains
      <p>{round(chains * 66, 3)} feet · {round(chains * 100, 3)} links · {round(chains * 4, 3)} rods</p>
      <p className="tiny">1 chain = 66 ft = 100 links = 4 rods. 1 mile = 80 chains = 5,280 ft. 1 acre = 43,560 ft².</p>
    </div>
  );
}

function Resources({ settings }: { settings: AppSettings }) {
  const list = RESOURCES.filter((r) => settings.examId === 'all' || !r.examIds || r.examIds.includes(settings.examId as 'fs' | 'ps' | 'or'));
  return (
    <div className="grid">
      <h2>Resources</h2>
      {list.map((r) => (
        <div className="card" key={r.id}>
          <strong>{r.title}</strong>
          <p className="muted">{r.description}</p>
          {r.url && r.url !== '#' && <a href={r.url} target="_blank" rel="noreferrer">Open</a>}
        </div>
      ))}
    </div>
  );
}

function History({ user }: { user: User }) {
  const answers = Storage.getAnswers(user.id).slice(-30).reverse();
  return (
    <div className="card">
      <h2>Recent answers</h2>
      {answers.length === 0 && <p className="muted">No sessions yet.</p>}
      {answers.map((a, i) => {
        const q = QUESTIONS.find((x) => x.id === a.questionId);
        return <p key={i}>{a.isCorrect ? '✓' : '✗'} {q?.prompt || a.questionId} · {a.mode}</p>;
      })}
    </div>
  );
}
