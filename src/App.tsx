import {
  Calculator,
  ClipboardList,
  FolderKanban,
  GitBranch,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  Settings as SettingsIcon,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccountPanel } from './components/AccountPanel';
import { AuthDialog } from './components/AuthDialog';
import { BrandMark } from './components/BrandMark';
import { Segmented } from './components/ui';
import { useAccount } from './lib/account';
import { takeRedirectError } from './lib/auth';
import { CALCULATORS } from './lib/keystrokes';
import { Storage } from './lib/storage';
import { supabase } from './lib/supabase';
import { useTheme } from './lib/theme';
import type { Page, StartSession } from './navigation';
import type { AppSettings, CalculatorId, DrillMode, ExamId } from './types';
import { Binder } from './views/Binder';
import { CalculatorLab } from './views/CalculatorLab';
import { Dashboard } from './views/Dashboard';
import { QuizCenter } from './views/QuizCenter';
import { Session } from './views/Session';
import { Settings } from './views/Settings';
import { Techniques } from './views/Techniques';
import { Tracks } from './views/Tracks';

type NavItem = { id: Page; label: string; icon: ReactNode };

const NAV: { section: string; items: NavItem[] }[] = [
  {
    section: 'Study',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
      { id: 'tracks', label: 'Exam Tracks', icon: <GraduationCap /> },
      { id: 'quiz', label: 'Quiz Center', icon: <ClipboardList /> },
      { id: 'binder', label: 'Binder & Weak Spots', icon: <FolderKanban /> },
    ],
  },
  {
    section: 'Reference',
    items: [
      { id: 'techniques', label: 'Decision Trees', icon: <GitBranch /> },
      { id: 'calculator', label: 'Calculator Lab', icon: <Calculator /> },
      { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
    ],
  },
];

const TABS: NavItem[] = [
  { id: 'dashboard', label: 'Home', icon: <LayoutDashboard /> },
  { id: 'quiz', label: 'Quiz', icon: <ClipboardList /> },
  { id: 'techniques', label: 'Trees', icon: <GitBranch /> },
  { id: 'calculator', label: 'Calc', icon: <Calculator /> },
  { id: 'binder', label: 'Binder', icon: <FolderKanban /> },
];

const EXAMS: { id: ExamId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fs', label: 'FS' },
  { id: 'ps', label: 'PS' },
  { id: 'or', label: 'Oregon' },
];

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => Storage.getSettings());
  const { theme, choice, setChoice } = useTheme();
  const account = useAccount();
  const [redirectError, setRedirectError] = useState(() => (supabase ? takeRedirectError() : null));
  const [signInOpen, setSignInOpen] = useState(redirectError !== null);
  const [page, setPage] = useState<Page>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [session, setSession] = useState<{ mode: DrillMode; examId: ExamId | 'all'; count: number; timed: boolean; topicId?: string } | null>(null);
  const [run, setRun] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    Storage.saveSettings(settings);
  }, [settings]);

  // A sync, an import, or another tab replaced what is saved. Rendering again rereads the rest.
  useEffect(() => Storage.subscribe((change) => {
    if (change === 'replace') setSettings(Storage.getSettings());
  }), []);

  const signedIn = account.user !== null;
  useEffect(() => {
    if (signedIn) setSignInOpen(false);
  }, [signedIn]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, run]);

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButton.current?.focus());
  };

  useEffect(() => {
    if (!menuOpen) return;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    const wide = window.matchMedia('(min-width: 901px)');
    const onWide = () => setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [menuOpen]);

  const openSignIn = () => {
    setRedirectError(null);
    setSignInOpen(true);
  };

  const examId = settings.selectedExam;
  const activeNav = page === 'session' ? 'quiz' : page;

  const navigate = (next: Page) => {
    setPage(next);
    setMenuOpen(false);
  };

  const pickExam = (id: ExamId | 'all') => setSettings((s) => ({ ...s, selectedExam: id }));

  const start: StartSession = (mode, count, timed = false, topicId, exam) => {
    if (exam) pickExam(exam);
    setSession({ mode, examId: exam ?? examId, count, timed, topicId });
    setRun((n) => n + 1);
    setPage('session');
  };

  return (
    <div className={`app ${page === 'session' ? 'in-session' : ''}`}>
      <a className="skip-link" href="#content" inert={menuOpen}>Skip to content</a>
      {menuOpen && <div className="scrim" onClick={closeMenu} />}
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`} aria-label="Navigation">
        <div className="brand">
          <BrandMark />
          <span>BoundaryLab</span>
          <button ref={closeButton} className="icon-btn menu-close" aria-label="Close menu" onClick={closeMenu}><X aria-hidden="true" /></button>
        </div>
        <nav aria-label="Main">
          {NAV.map((group) => (
            <div className="nav-group" key={group.section}>
              <p>{group.section}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  className="nav-btn"
                  aria-current={activeNav === item.id ? 'page' : undefined}
                  onClick={() => navigate(item.id)}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <label className="field sidebar-calc">
          My allowed calculator
          <select
            aria-label="My Allowed Calculator"
            value={settings.calculator}
            onChange={(e) => setSettings({ ...settings, calculator: e.target.value as CalculatorId })}
          >
            {CALCULATORS.map((c) => <option key={c.id} value={c.id}>{c.short}</option>)}
          </select>
        </label>
        <AccountPanel account={account} onSignIn={openSignIn} />
      </aside>

      <div className="main" inert={menuOpen}>
        <header className="topbar">
          <button
            ref={menuButton}
            className="icon-btn menu-btn"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
          <Segmented label="Exam track" className="exam-picker" value={examId} options={EXAMS} onChange={pickExam} />
          <button
            className="btn ghost theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setChoice(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </header>
        <main className="content" id="content" tabIndex={-1}>
          {page === 'dashboard' && <Dashboard examId={examId} name={settings.displayName} onStart={start} onNavigate={navigate} />}
          {page === 'tracks' && <Tracks onStart={start} />}
          {page === 'quiz' && <QuizCenter examId={examId} onStart={start} />}
          {page === 'session' && session && (
            <Session
              key={run}
              {...session}
              calculator={settings.calculator}
              onExit={() => { setSession(null); setPage('dashboard'); }}
            />
          )}
          {page === 'techniques' && <Techniques key={examId} examId={examId} />}
          {page === 'calculator' && <CalculatorLab calculator={settings.calculator} />}
          {page === 'binder' && <Binder examId={examId} onStart={start} />}
          {page === 'settings' && <Settings settings={settings} onChange={setSettings} themeChoice={choice} onTheme={setChoice} account={account} onSignIn={openSignIn} />}
        </main>
        <nav className="mobile-nav" aria-label="Quick">
          {TABS.map((item) => (
            <button key={item.id} aria-current={activeNav === item.id ? 'page' : undefined} onClick={() => navigate(item.id)}>
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      {signInOpen && !signedIn && <AuthDialog initialError={redirectError} onClose={() => setSignInOpen(false)} />}
    </div>
  );
}
