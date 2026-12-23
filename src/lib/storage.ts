import type {
  AppSettings,
  BinderEntry,
  ExamId,
  QuestionProgress,
  SessionRecord,
  SyllabusMastery,
} from '../types';

const KEYS = {
  settings: 'bl2_settings',
  progress: 'bl2_progress',
  syllabus: 'bl2_syllabus',
  sessions: 'bl2_sessions',
  binder: 'bl2_binder',
  flags: 'bl2_flags',
};

const defaultSettings: AppSettings = {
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

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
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
  progressKey(examId: ExamId, questionId: string): string {
    return `${examId}:${questionId}`;
  },
};
