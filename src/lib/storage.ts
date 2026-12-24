import type {
  AppSettings,
  BinderEntry,
  ExamId,
  QuestionProgress,
  QuestionReport,
  SessionRecord,
  StudyState,
  SyllabusMastery,
  Theme,
} from '../types';

const KEYS = {
  settings: 'bl2_settings',
  progress: 'bl2_progress',
  syllabus: 'bl2_syllabus',
  sessions: 'bl2_sessions',
  binder: 'bl2_binder',
  saved: 'bl2_saved',
  reports: 'bl2_reports',
  /** A bare string, not JSON: the inline script in index.html reads it before first paint. */
  theme: 'bl2_theme',
};

/** `edit` is one change made in the app. `replace` is a whole merged state, or another tab: reread everything. */
export type StorageChange = 'edit' | 'replace';
const listeners = new Set<(change: StorageChange) => void>();

export const defaultSettings: AppSettings = {
  displayName: 'Surveyor',
  calculator: 'hp35s-rpn',
  selectedExam: 'or',
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function put(key: string, raw: string): boolean {
  if (localStorage.getItem(key) === raw) return false;
  localStorage.setItem(key, raw);
  return true;
}

function emit(change: StorageChange): void {
  for (const listener of [...listeners]) listener(change);
}

function write(key: string, value: unknown): void {
  if (put(key, JSON.stringify(value))) emit('edit');
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === null || Object.values(KEYS).includes(event.key)) emit('replace');
  });
}

export const Storage = {
  getSettings(): AppSettings {
    // Older versions kept the theme here as `dark`. It now lives in lib/theme.
    const { dark: _dark, ...saved } = read<Partial<AppSettings> & { dark?: boolean }>(KEYS.settings, {});
    return { ...defaultSettings, ...saved };
  },
  saveSettings(settings: AppSettings): void {
    write(KEYS.settings, settings);
  },
  getProgress(): Record<string, QuestionProgress> {
    return read(KEYS.progress, {});
  },
  saveProgress(progress: Record<string, QuestionProgress>): void {
    write(KEYS.progress, progress);
  },
  getSyllabus(): Record<string, SyllabusMastery> {
    return read(KEYS.syllabus, {});
  },
  saveSyllabus(data: Record<string, SyllabusMastery>): void {
    write(KEYS.syllabus, data);
  },
  getSessions(): SessionRecord[] {
    return read(KEYS.sessions, []);
  },
  saveSessions(sessions: SessionRecord[]): void {
    write(KEYS.sessions, sessions);
  },
  getBinder(): Record<string, BinderEntry> {
    return read(KEYS.binder, {});
  },
  saveBinder(binder: Record<string, BinderEntry>): void {
    write(KEYS.binder, binder);
  },
  getSavedQuestionIds(): string[] {
    return read(KEYS.saved, []);
  },
  saveSavedQuestionIds(ids: string[]): void {
    write(KEYS.saved, ids);
  },
  getQuestionReports(): QuestionReport[] {
    return read(KEYS.reports, []);
  },
  saveQuestionReports(reports: QuestionReport[]): void {
    write(KEYS.reports, reports);
  },
  getTheme(): Theme | null {
    try {
      const value = localStorage.getItem(KEYS.theme);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  },
  /** Null clears the choice, so the app follows the device. */
  saveTheme(theme: Theme | null): void {
    try {
      const before = Storage.getTheme();
      if (theme) localStorage.setItem(KEYS.theme, theme);
      else localStorage.removeItem(KEYS.theme);
      if (before !== theme) emit('edit');
    } catch {
      // Private browsing can refuse storage; the choice still holds for this visit.
    }
  },
  /** Everything an account or a backup carries. */
  getStudyState(): StudyState {
    return {
      progress: Storage.getProgress(),
      sessions: Storage.getSessions(),
      binder: Storage.getBinder(),
      settings: Storage.getSettings(),
      theme: Storage.getTheme() ?? 'system',
      savedQuestionIds: Storage.getSavedQuestionIds(),
      questionReports: Storage.getQuestionReports(),
    };
  },
  /** Writes a merged state. Throws, with the old state back in place, when the browser runs out of room. */
  replaceStudyState(state: StudyState): void {
    const next: [string, string | null][] = [
      [KEYS.progress, JSON.stringify(state.progress)],
      [KEYS.sessions, JSON.stringify(state.sessions)],
      [KEYS.binder, JSON.stringify(state.binder)],
      [KEYS.settings, JSON.stringify({ ...defaultSettings, ...state.settings })],
      [KEYS.theme, state.theme === 'system' ? null : state.theme],
      [KEYS.saved, JSON.stringify(state.savedQuestionIds)],
      [KEYS.reports, JSON.stringify(state.questionReports)],
    ];
    const before = next.map(([key]) => [key, localStorage.getItem(key)] as const);
    const set = (key: string, raw: string | null) => (raw === null ? localStorage.removeItem(key) : localStorage.setItem(key, raw));
    try {
      for (const [key, raw] of next) set(key, raw);
    } catch (error) {
      for (const [key] of before) localStorage.removeItem(key);
      for (const [key, raw] of before) set(key, raw);
      throw error;
    }
    emit('replace');
  },
  subscribe(listener: (change: StorageChange) => void): () => void {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  },
  progressKey(examId: ExamId, questionId: string): string {
    return `${examId}:${questionId}`;
  },
};
