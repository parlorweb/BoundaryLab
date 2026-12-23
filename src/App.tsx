import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Compass,
  Flag,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Landmark,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Menu,
  Moon,
  Play,
  RotateCcw,
  Scale,
  Search,
  Settings as SettingsIcon,
  Sparkles,
  Strikethrough,
  Sun,
  Target,
  Timer,
  Trees,
  X,
} from 'lucide-react';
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
import { gradeLookup, lookupOptions, resolveAuthority } from './lib/lookup';
import { isDue } from './lib/srs';
import { Storage } from './lib/storage';
import { strategyTip } from './lib/strategy';
import type { AppSettings, CalculatorId, DrillMode, ExamId, Question } from './types';

/** Starts a session on the selected track, or on `trackId` when the user clicked a specific one. */
type StartSession = (mode: DrillMode, count: number, timed?: boolean, topicId?: string, trackId?: ExamId) => void;

const DEFAULT_CONFIDENCE = 3;

type Page = 'dashboard' | 'tracks' | 'quiz' | 'session' | 'techniques' | 'calculator' | 'binder' | 'settings';

const NAV: { section: string; items: { id: Page; label: string; icon: ReactNode }[] }[] = [
  {
    section: 'OVERVIEW',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
      { id: 'tracks', label: 'Exam Tracks', icon: <GraduationCap /> },
    ],
  },
  {
    section: 'STUDY MODES',
    items: [{ id: 'quiz', label: 'Quiz Center', icon: <ClipboardList /> }],
  },
  {
    section: 'PROGRESS',
    items: [{ id: 'binder', label: 'Binder & Weak Spots', icon: <FolderKanban /> }],
  },
  {
    section: 'REFERENCE',
    items: [
      { id: 'techniques', label: 'Decision Trees', icon: <GitBranch /> },
      { id: 'calculator', label: 'Calculator Lab', icon: <Calculator /> },
      { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
    ],
  },
];

const EXAM_PILLS: { id: ExamId | 'all'; label: string; icon: ReactNode }[] = [
  { id: 'all', label: 'All', icon: <Layers /> },
  { id: 'fs', label: 'FS', icon: <Compass /> },
  { id: 'ps', label: 'PS', icon: <Scale /> },
  { id: 'or', label: 'Oregon', icon: <Trees /> },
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

  const start: StartSession = (mode, count, timed = false, topicId, trackId) => {
    if (trackId) setSettings((current) => ({ ...current, selectedExam: trackId }));
    setSession({ mode, examId: trackId ?? examId, count, timed, topicId });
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
        {NAV.map((group) => (
          <div key={group.section}>
            <div className="nav-section">{group.section}</div>
            {group.items.map((item) => (
              <button
                key={item.id}
                className={`nav-btn ${page === item.id || (page === 'session' && item.id === 'quiz') ? 'active' : ''}`}
                onClick={() => { setPage(item.id); setMenuOpen(false); }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        ))}
      </aside>
      <div className="main">
        <header className="topbar">
          <div className="icon-row">
            <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}><Menu /></button>
            <div className="exam-pills" role="tablist" aria-label="Exam track">
              {EXAM_PILLS.map((pill) => (
                <button
                  key={pill.id}
                  className={`pill-btn ${settings.selectedExam === pill.id ? 'active' : ''}`}
                  onClick={() => setSettings({ ...settings, selectedExam: pill.id })}
                >
                  {pill.icon}
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
          <div className="icon-row">
            <select
              aria-label="My Allowed Calculator"
              value={settings.calculator}
              onChange={(e) => setSettings({ ...settings, calculator: e.target.value as CalculatorId })}
            >
              {CALCULATORS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <button
              className="icon-btn"
              aria-label={settings.dark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setSettings({ ...settings, dark: !settings.dark })}
            >
              {settings.dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </header>
        <div className="content">
          {page === 'dashboard' && <Dashboard examId={examId} name={settings.displayName} onStart={start} onNavigate={setPage} tick={tick} />}
          {page === 'tracks' && <Tracks onStart={start} />}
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
          {[
            { id: 'dashboard' as Page, label: 'Home', icon: <LayoutDashboard /> },
            { id: 'quiz' as Page, label: 'Quiz', icon: <ClipboardList /> },
            { id: 'techniques' as Page, label: 'Trees', icon: <GitBranch /> },
            { id: 'calculator' as Page, label: 'Calc', icon: <Calculator /> },
            { id: 'binder' as Page, label: 'Binder', icon: <FolderKanban /> },
          ].map((item) => (
            <button key={item.id} className="icon-btn" aria-label={item.label} onClick={() => setPage(item.id)}>{item.icon}</button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function examHero(examId: ExamId | 'all') {
  if (examId === 'fs') return { className: 'hero fs', eyebrow: 'NCEES FS', detail: 'Closed book · 6 hours · FS Reference Handbook' };
  if (examId === 'ps') return { className: 'hero ps', eyebrow: 'NCEES PS', detail: 'Closed book · 7 hours · PS Reference Handbook' };
  if (examId === 'or') return { className: 'hero', eyebrow: 'OREGON EXAM', detail: 'OSBEELS exam · 4 hours · Open book · OR statutes & OCRS' };
  return { className: 'hero all', eyebrow: 'ALL EXAMS', detail: 'FS, PS, and Oregon PLS in one review queue' };
}

function topicStats(examId: ExamId | 'all') {
  const progress = Storage.getProgress();
  const topics = examId === 'all' ? TOPICS : TOPICS.filter((t) => t.examId === examId);
  return topics
    .map((topic) => {
      const questions = QUESTIONS.filter((q) => q.topicId === topic.id);
      const rows = questions
        .map((q) => Object.values(progress).find((p) => p.questionId === q.id))
        .filter(Boolean);
      const attempts = rows.reduce((sum, row) => sum + (row?.attempts ?? 0), 0);
      const correct = rows.reduce((sum, row) => sum + (row?.correct ?? 0), 0);
      return {
        topic,
        questions: questions.length,
        attempts,
        pct: attempts ? Math.round((correct / attempts) * 100) : 0,
      };
    })
    .filter((row) => row.questions > 0);
}

function Dashboard({ examId, name, onStart, onNavigate, tick }: {
  examId: ExamId | 'all';
  name: string;
  onStart: StartSession;
  onNavigate: (p: Page) => void;
  tick: number;
}) {
  void tick;
  const due = dueCount(examId);
  const missed = missedCount(examId);
  const count = questionsForExam(examId).length;
  const progress = Object.values(Storage.getProgress()).filter((p) => examId === 'all' || p.examId === examId);
  const attempts = progress.reduce((sum, p) => sum + p.attempts, 0);
  const correct = progress.reduce((sum, p) => sum + p.correct, 0);
  const accuracy = attempts ? Math.round((correct / attempts) * 100) : null;
  const mastered = progress.filter((p) => p.repetitions >= 2 && !p.missed).length;
  const hero = examHero(examId);
  const mastery = topicStats(examId);
  const queue = progress.filter((p) => isDue(p.dueAt)).slice(0, 5);

  return (
    <div className="grid">
      <section className={hero.className}>
        <div>
          <div className="eyebrow">{hero.eyebrow}</div>
          <h2>Welcome back, {name || 'Surveyor'}</h2>
          <p>{hero.detail}</p>
        </div>
        <button className="btn primary" onClick={() => onStart('mcq', 5)}>
          <Play /> Quick Practice
        </button>
      </section>

      <div className="grid cards">
        <div className="card stat">
          <div className="icon"><Target /></div>
          <div className="value">{accuracy === null ? '—' : `${accuracy}%`}</div>
          <div className="label">Accuracy</div>
        </div>
        <div className="card stat">
          <div className="icon"><Check /></div>
          <div className="value">{mastered}/{count}</div>
          <div className="label">Mastered</div>
        </div>
        <div className="card stat">
          <div className="icon"><Sparkles /></div>
          <div className="value">{due}</div>
          <div className="label">Due for review</div>
        </div>
        <div className="card stat">
          <div className="icon"><AlertTriangle /></div>
          <div className="value">{missed}</div>
          <div className="label">Missed, still open</div>
        </div>
        <div className="card stat">
          <div className="icon"><BookOpen /></div>
          <div className="value">{count}</div>
          <div className="label">Questions</div>
        </div>
      </div>

      <div className="card">
        <h3>Topic proficiency</h3>
        <div className="mastery">
          {mastery.map((row) => (
            <div className="mastery-row" key={row.topic.id}>
              <header>
                <strong>{row.topic.name}</strong>
                <span className="muted">{row.pct}% · {row.attempts} attempts · {row.questions} questions</span>
              </header>
              <div className="bar"><span style={{ width: `${row.pct}%` }} /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h3>Today’s spaced repetition queue</h3>
          <button className="btn" onClick={() => onStart('review', 8)}>Review due items ({due})</button>
        </div>
        {queue.length === 0 ? (
          <p className="muted">Nothing is due yet. A short practice set will start the review schedule.</p>
        ) : (
          <div className="grid">
            {queue.map((item) => {
              const q = QUESTIONS.find((question) => question.id === item.questionId);
              return (
                <div className="tip" key={`${item.examId}-${item.questionId}`}>
                  <Timer />
                  <span>{q?.prompt ?? item.questionId}</span>
                </div>
              );
            })}
          </div>
        )}
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn" onClick={() => onStart('clinic', 8)}>Mistake Clinic ({missed})</button>
          <button className="btn" onClick={() => onStart('guided', 6)}><Lightbulb /> Guided walkthroughs</button>
          <button className="btn" onClick={() => onNavigate('techniques')}><GitBranch /> Decision trees</button>
          <button className="btn" onClick={() => onNavigate('calculator')}><Calculator /> Calculator lab</button>
        </div>
      </div>
    </div>
  );
}

function Tracks({ onStart }: { onStart: StartSession }) {
  return (
    <div className="grid">
      {EXAM_PACKS.map((pack) => (
        <div className="card" key={pack.id}>
          <p className="pill">{pack.openBook ? 'Open book' : 'Closed book'}</p>
          <h2>{pack.fullName}</h2>
          <p className="muted">{pack.description}</p>
          <p>{questionsForExam(pack.id).length} questions · {pack.durationMin} min</p>
          <div className="row">
            <button className="btn primary" onClick={() => onStart('mcq', 10, false, undefined, pack.id)}><Play /> Practice {pack.name}</button>
            <button className="btn" onClick={() => onStart('mock', pack.id === 'or' ? 20 : 25, true, undefined, pack.id)}><Timer /> Timed mock</button>
          </div>
          <div className="grid" style={{ marginTop: 14 }}>
            {TOPICS.filter((t) => t.examId === pack.id).map((topic) => (
              <button key={topic.id} className="choice" onClick={() => onStart('mcq', 8, false, topic.id, pack.id)}>
                <span className="letter"><Landmark /></span>
                <span>
                  <strong>{topic.name}</strong>
                  <div className="muted">{topic.description}</div>
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function QuizCenter({ onStart }: { onStart: StartSession }) {
  const modes: { mode: DrillMode; label: string; count: number; timed?: boolean; blurb: string; icon: ReactNode }[] = [
    { mode: 'mcq', label: 'Multiple Choice', count: 10, blurb: 'Standard exam-style questions with worked solutions.', icon: <ClipboardList /> },
    { mode: 'guided', label: 'Guided Step-by-Step', count: 6, blurb: 'Unlock one hint or step at a time before you answer.', icon: <Lightbulb /> },
    { mode: 'lookup', label: 'Timed Authority Lookup', count: 6, timed: true, blurb: 'Find the ORS, OAR, BLM, or handbook citation fast.', icon: <Search /> },
    { mode: 'trap', label: 'Trap Spotter', count: 6, blurb: 'Name the mistake people make before you compute.', icon: <AlertTriangle /> },
    { mode: 'calc', label: 'Calculator Speed Drill', count: 6, blurb: 'Compute, then check the keystrokes for your calculator.', icon: <Calculator /> },
    { mode: 'mock', label: 'Full Timed Mock Exam', count: 20, timed: true, blurb: 'Pacing, flags, and strike-through elimination.', icon: <Timer /> },
    { mode: 'interleaved', label: '15-minute Focused Set', count: 12, blurb: 'Mixed topics so you practice choosing the method.', icon: <Layers /> },
    { mode: 'clinic', label: 'Mistake Clinic', count: 8, blurb: 'Only questions you missed or still find shaky.', icon: <Target /> },
  ];
  return (
    <div className="grid cards">
      {modes.map((m) => (
        <div className="card mode-card" key={m.mode}>
          <div className="icon">{m.icon}</div>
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
  const [result, setResult] = useState<'correct' | 'incorrect' | null>(null);
  const [stepsOpen, setStepsOpen] = useState(mode === 'guided' ? 0 : 99);
  const [hintOpen, setHintOpen] = useState(false);
  const [confidence, setConfidence] = useState(DEFAULT_CONFIDENCE);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [seconds, setSeconds] = useState(timed ? (mode === 'mock' ? 45 * 60 : 8 * 60) : 0);
  const [lookupPick, setLookupPick] = useState('');
  const [calcOpen, setCalcOpen] = useState(false);
  const q = questions[index];
  const revealed = result !== null;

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
    const ok = mode === 'lookup' ? gradeLookup(q, lookupPick) : gradeQuestion(q, selected, fill);
    const exam = (examId === 'all' ? q.examIds[0] : examId) as ExamId;
    recordAnswer({ question: q, examId: exam, isCorrect: ok, confidence });
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    setResult(ok ? 'correct' : 'incorrect');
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
    setResult(null);
    setConfidence(DEFAULT_CONFIDENCE);
    setStepsOpen(mode === 'guided' ? 0 : 99);
    setHintOpen(false);
    setLookupPick('');
  };

  const pace = timed ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : 'Untimed';
  const expectedAuthorityId = mode === 'lookup' ? resolveAuthority(q)?.id : undefined;

  return (
    <div className="quiz-shell">
      <div className="quiz-top">
        <button className="btn" onClick={onExit}><X /> Exit</button>
        <div className="icon-row">
          <span className="pill">{topicName(q.topicId)}</span>
          <span className="pill">{index + 1} / {questions.length}</span>
          <span className="pill"><Timer /> {pace}</span>
        </div>
        <button
          className={`btn ${flagged.includes(q.id) ? 'primary' : ''}`}
          onClick={() => setFlagged((f) => f.includes(q.id) ? f.filter((id) => id !== q.id) : [...f, q.id])}
        >
          <Flag /> {flagged.includes(q.id) ? 'Flagged' : 'Flag'}
        </button>
      </div>
      <div className="progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
      <div className="card">
        <div className="tip"><CircleHelp /> <span>{strategyTip(q, mode)}</span></div>
        <h2 className="prompt">{q.prompt}</h2>
        {hintOpen && (
          <div className="hint-panel" data-testid="hint-panel" role="status">
            <strong>Hint</strong>
            <p>{q.hint}</p>
          </div>
        )}
        {mode === 'guided' && (
          <div className="walkthrough">
            {q.walkthrough.steps.slice(0, stepsOpen).map((step, i) => (
              <div className="walk-card" key={`${q.id}-g-${i}`}>{step}</div>
            ))}
            {stepsOpen < q.walkthrough.steps.length && (
              <button className="btn" onClick={() => setStepsOpen(stepsOpen + 1)}><Lightbulb /> Unlock next step</button>
            )}
          </div>
        )}
        {mode === 'lookup' ? (
          <div>
            <p className="muted">Which authority should you open first?</p>
            {lookupOptions(q, examId).map((a) => (
              <button
                key={a.id}
                className={`choice ${lookupPick === a.id ? 'selected' : ''} ${revealed && a.id === expectedAuthorityId ? 'correct' : ''} ${revealed && lookupPick === a.id && a.id !== expectedAuthorityId ? 'wrong' : ''}`}
                onClick={() => { if (!revealed) setLookupPick(a.id); }}
                style={{ marginBottom: 10 }}
              >
                <span className="letter"><Search /></span>
                <span>{a.label} — {a.citation}</span>
              </button>
            ))}
          </div>
        ) : q.type === 'fill' ? (
          <input aria-label="Answer" value={fill} onChange={(e) => setFill(e.target.value)} />
        ) : (
          q.choices.map((choice) => (
            <div key={choice.id} className="choice-row">
              <button
                className={`choice ${selected.includes(choice.id) ? 'selected' : ''} ${struck.includes(choice.id) ? 'struck' : ''} ${revealed && choice.isCorrect ? 'correct' : ''} ${revealed && selected.includes(choice.id) && !choice.isCorrect ? 'wrong' : ''}`}
                onClick={() => {
                  if (revealed) return;
                  if (q.type === 'multi') setSelected((s) => s.includes(choice.id) ? s.filter((id) => id !== choice.id) : [...s, choice.id]);
                  else setSelected([choice.id]);
                }}
              >
                <span className="letter">{choice.choiceKey}</span>
                <span className="choice-text">{choice.text}</span>
              </button>
              {!revealed && (
                <button
                  className={`strike-btn ${struck.includes(choice.id) ? 'active' : ''}`}
                  aria-label={`Strike through choice ${choice.choiceKey}`}
                  title="Strike through"
                  onClick={() => setStruck((s) => s.includes(choice.id) ? s.filter((id) => id !== choice.id) : [...s, choice.id])}
                >
                  <Strikethrough />
                </button>
              )}
            </div>
          ))
        )}
        {!revealed && (
          <label className="row" style={{ marginTop: 14 }}>
            <strong>Confidence</strong>
            <input
              type="range"
              aria-label="Confidence"
              min={1}
              max={5}
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
            />
            <span data-testid="confidence-value">{confidence} / 5</span>
            <span className="muted">How sure are you? This sets when the question comes back for review.</span>
          </label>
        )}
        {!revealed ? (
          <div className="quiz-footer">
            <div className="icon-row">
              <button
                className={`btn ${hintOpen ? 'primary' : ''}`}
                aria-expanded={hintOpen}
                onClick={() => setHintOpen((open) => !open)}
              >
                <Lightbulb /> {hintOpen ? 'Hide Hint' : 'Hint'}
              </button>
              <button className="btn" onClick={() => setCalcOpen((v) => !v)}><Calculator /> Calculator</button>
            </div>
            <button className="btn primary" onClick={submit} disabled={mode === 'lookup' ? !lookupPick : q.type === 'fill' ? !fill : selected.length === 0}>
              Submit Answer <ArrowRight />
            </button>
          </div>
        ) : (
          <WalkthroughReveal
            question={q}
            calculator={calculator}
            correct={result === 'correct'}
            confidence={confidence}
            onNext={next}
            last={index + 1 === questions.length}
          />
        )}
      </div>
      {calcOpen && (
        <div className="calc-overlay card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <strong>Calculator</strong>
            <button className="icon-btn" aria-label="Close calculator" onClick={() => setCalcOpen(false)}><X /></button>
          </div>
          <MiniCalc />
        </div>
      )}
    </div>
  );
}

function WalkthroughReveal({ question, calculator, correct, confidence, onNext, last }: {
  question: Question;
  calculator: CalculatorId;
  correct: boolean;
  confidence: number;
  onNext: () => void;
  last: boolean;
}) {
  return (
    <div className="walkthrough">
      <div className={`walk-card ${correct ? 'result' : ''}`}>
        <strong>{correct ? 'Correct.' : 'Not quite.'}</strong>
        <p className="muted">{question.explanation}</p>
        {question.citation && <span className="pill">{question.citation}</span>}
      </div>
      <div className="walk-card">
        <h3>Governing rule</h3>
        <p>{question.walkthrough.problemType}</p>
        <p className="muted">{question.walkthrough.authority}</p>
      </div>
      <div className="walk-card">
        <h3>Step-by-step</h3>
        <ol>{question.walkthrough.steps.map((step, i) => <li key={`${question.id}-s-${i}`}>{step}</li>)}</ol>
      </div>
      <div className="walk-card">
        <h3>Calculator keystrokes · {CALCULATORS.find((c) => c.id === calculator)?.short}</h3>
        <div className="key-pills">
          {solutionKeys(calculator, question.calcProblem, question.prompt).map((line, i) => (
            <span className="key-pill" key={`${question.id}-k-${i}`}>{line}</span>
          ))}
        </div>
      </div>
      <div className="walk-card">
        <h3>Common exam trap</h3>
        <p>{question.walkthrough.trap}</p>
      </div>
      <div className="quiz-footer">
        <span className="muted">Confidence recorded: {confidence} / 5. Review the rule, then move on while it is still fresh.</span>
        <button className="btn primary" onClick={onNext}>{last ? 'Finish' : 'Next Question'} <ChevronRight /></button>
      </div>
    </div>
  );
}

function MiniCalc() {
  const [calc, setCalc] = useState<CalcState>(() => createCalc('alg'));
  const press = (label: string) => {
    if (label === 'C') return setCalc(clearAll(calc));
    if (label === '=') return setCalc(equalsAlg(calc));
    if (['+', '-', '*', '/'].includes(label)) return setCalc(setOp(calc, label));
    setCalc(inputDigit(calc, label));
  };
  return (
    <div>
      <div className="display">{calc.display}</div>
      <div className="calc">
        {['7', '8', '9', '/', 'C', '4', '5', '6', '*', '=', '1', '2', '3', '-', '0', '.', '+/-', '+', 'sqrt'].map((k) => (
          <button key={k} onClick={() => (k === '+/-' ? setCalc(changeSign(calc)) : k === 'sqrt' ? setCalc(unary(calc, 'sqrt')) : press(k))}>{k}</button>
        ))}
      </div>
    </div>
  );
}

function Techniques({ examId }: { examId: ExamId | 'all' }) {
  const trees = DECISION_TREES.filter((t) => examId === 'all' || t.examIds.includes(examId));
  const [treeId, setTreeId] = useState(trees[0]?.id);
  const tree = trees.find((t) => t.id === treeId) ?? trees[0];
  const [path, setPath] = useState<string[]>(tree ? [tree.startId] : []);
  const nodeId = path[path.length - 1];
  const node = tree?.nodes.find((n) => n.id === nodeId);
  if (!tree || !node) return <p>No trees for this track.</p>;

  const go = (id: string) => setPath((current) => [...current, id]);

  return (
    <div className="tree-layout">
      <div className="row">
        {trees.map((t) => (
          <button
            key={t.id}
            className={`pill-btn ${t.id === tree.id ? 'active' : ''}`}
            onClick={() => { setTreeId(t.id); setPath([t.startId]); }}
          >
            <GitBranch /> {t.title}
          </button>
        ))}
      </div>
      <div className="card">
        <h2>{tree.title}</h2>
        <p className="muted">{tree.summary}</p>
      </div>
      <div className="tree-path">
        {path.map((id, i) => {
          const step = tree.nodes.find((n) => n.id === id);
          if (!step) return null;
          const current = i === path.length - 1;
          return (
            <div key={`${id}-${i}`}>
              {i > 0 && <div className="tree-arrow" />}
              <div className={`tree-card ${current ? 'current' : ''} ${step.result ? 'result' : ''}`}>
                <p className="pill">Step {i + 1}</p>
                <h3>{step.prompt}</h3>
                {step.result && <p>{step.result}</p>}
                {current && !step.result && (
                  <div className="row">
                    {step.yes && <button className="btn primary" onClick={() => go(step.yes!)}>Yes</button>}
                    {step.no && <button className="btn" onClick={() => go(step.no!)}>No</button>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <button className="btn" onClick={() => setPath([tree.startId])}><RotateCcw /> Restart</button>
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

  const keys = ['7', '8', '9', '/', 'C', '4', '5', '6', '*', 'sqrt', '1', '2', '3', '-', 'sin', '0', '.', '+/-', '+', 'cos', 'DMS→DD', 'DD→DMS', 'tan', 'ENTER', 'STO'];

  return (
    <div className="calc-shell">
      <div className="calc-body">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <p className="pill">Practice calculator</p>
            <h2 style={{ margin: '8px 0 0' }}>Algebraic & RPN</h2>
          </div>
          <div className="icon-row">
            <button className={`pill-btn ${mode === 'alg' ? 'active' : ''}`} onClick={() => { setMode('alg'); setCalc(createCalc('alg')); }}>Algebraic</button>
            <button className={`pill-btn ${mode === 'rpn' ? 'active' : ''}`} onClick={() => { setMode('rpn'); setCalc(createCalc('rpn')); }}>RPN</button>
          </div>
        </div>
        <div className="display" data-testid="calc-display">{calc.display}</div>
        {mode === 'rpn' && <p className="muted">Stack Y {calc.stack[1]} · Z {calc.stack[2]} · T {calc.stack[3]} · M {calc.memory}</p>}
        <div className="calc">
          {keys.map((k) => (
            <button
              key={k}
              className={k === 'ENTER' ? 'enter' : ['+', '-', '*', '/', 'C'].includes(k) ? 'op' : ''}
              onClick={() => (k === 'STO' ? setCalc(memStore(calc)) : press(k))}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <button className="btn" onClick={() => setCalc(memRecall(calc))}>RCL</button>
          <button className="btn" onClick={() => setCalc(swapXY(calc))}>x↔y</button>
          <button className="btn" onClick={() => setCalc(rollDown(calc))}>R↓</button>
          <button className="btn" onClick={() => setCalc(dropX(calc))}>Drop</button>
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <label className="muted">Azimuth °
            <input aria-label="Azimuth" value={az} onChange={(e) => setAz(e.target.value)} />
          </label>
          <label className="muted">Distance
            <input aria-label="Distance" value={dist} onChange={(e) => setDist(e.target.value)} />
          </label>
          <button className="btn primary" onClick={() => setCalc(recSurvey(calc, Number(az), Number(dist)))}>Rec</button>
        </div>
        {calc.lastRec && <p>ΔN {calc.lastRec.lat.toFixed(3)} · ΔE {calc.lastRec.dep.toFixed(3)}</p>}
        <div className="row">
          <label className="muted">ΔN
            <input aria-label="Delta N" value={dN} onChange={(e) => setDN(e.target.value)} />
          </label>
          <label className="muted">ΔE
            <input aria-label="Delta E" value={dE} onChange={(e) => setDE(e.target.value)} />
          </label>
          <button className="btn" onClick={() => setCalc(polSurvey(calc, Number(dN), Number(dE)))}>Pol</button>
        </div>
        {calc.lastPol && <p>Distance {calc.lastPol.distance.toFixed(3)} · Azimuth {calc.lastPol.azimuth.toFixed(4)}°</p>}
      </div>
      <div className="card">
        <p className="pill">{CALCULATORS.find((c) => c.id === calculator)?.label}</p>
        <h3>{drill.title}</h3>
        <p>{drill.prompt}</p>
        <div className="row">
          <input aria-label="Drill answer" value={guess} onChange={(e) => setGuess(e.target.value)} />
          <button className="btn primary" onClick={() => {
            const ok = Math.abs(Number(guess) - drill.answer) <= drill.tolerance;
            setDrillMsg(ok ? 'Correct.' : `Not yet. ${drill.explanation}`);
          }}>Check</button>
        </div>
        <p>{drillMsg}</p>
        <h3>Keystroke coach</h3>
        <div className="key-pills">
          {solutionKeys(calculator, drill.problem, drill.prompt).map((line, i) => (
            <span className="key-pill" key={`${drill.id}-${i}`}>{line}</span>
          ))}
        </div>
        <button className="btn" style={{ marginTop: 14 }} onClick={() => { setDrillIndex((drillIndex + 1) % CALC_DRILLS.length); setGuess(''); setDrillMsg(''); }}>
          Next drill <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function Binder({ examId, onStart, tick }: { examId: ExamId | 'all'; onStart: StartSession; tick: number }) {
  const [binder, setBinder] = useState(() => Storage.getBinder());
  const progress = Storage.getProgress();
  void tick;
  const weak = Object.values(progress).filter((p) => p.missed && (examId === 'all' || p.examId === examId));
  const authorities = AUTHORITIES.filter((a) => examId === 'all' || a.examIds.includes(examId as ExamId));
  return (
    <div className="grid">
      <div className="card">
        <h2>My Binder Crosswalk</h2>
        <p className="muted">Record the physical binder and tab you will actually grab on exam day.</p>
        <div className="binder-table">
          {authorities.map((a) => {
            const entry = binder[a.id] ?? { authorityId: a.id, binder: '', tab: '', notes: '' };
            return (
              <div key={a.id} className="binder-row">
                <div>
                  <strong>{a.label}</strong>
                  <div className="muted">{a.citation} · {a.where}</div>
                </div>
                <input aria-label={`${a.id}-binder`} placeholder="Binder" value={entry.binder} onChange={(e) => {
                  const next = { ...binder, [a.id]: { ...entry, binder: e.target.value } };
                  setBinder(next); Storage.saveBinder(next);
                }} />
                <input aria-label={`${a.id}-tab`} placeholder="Tab" value={entry.tab} onChange={(e) => {
                  const next = { ...binder, [a.id]: { ...entry, tab: e.target.value } };
                  setBinder(next); Storage.saveBinder(next);
                }} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="card">
        <h2>Weak spots</h2>
        <p className="muted">{weak.length} open misses</p>
        <button className="btn primary" onClick={() => onStart('clinic', 8)}><Target /> Open Mistake Clinic</button>
        <div className="grid" style={{ marginTop: 12 }}>
          {weak.length === 0 && <p className="muted">No open misses yet. Missed questions will collect here for review.</p>}
          {weak.slice(0, 8).map((p) => {
            const q = QUESTIONS.find((item) => item.id === p.questionId);
            return <div className="tip" key={p.questionId}><AlertTriangle /> <span>{q?.prompt ?? p.questionId}</span></div>;
          })}
        </div>
      </div>
      <div className="card">
        <h3>Reference shelf</h3>
        {RESOURCES.slice(0, 8).map((r) => (
          <p key={r.id}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></p>
        ))}
      </div>
    </div>
  );
}

function Settings({ settings, onChange }: { settings: AppSettings; onChange: (s: AppSettings) => void }) {
  return (
    <div className="card">
      <h2>Settings</h2>
      <label className="grid">Display name
        <input value={settings.displayName} onChange={(e) => onChange({ ...settings, displayName: e.target.value })} />
      </label>
      <p className="muted">Progress stays in this browser. No account is required.</p>
    </div>
  );
}
