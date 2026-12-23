import type {
  AnswerRecord,
  AppSettings,
  BinderEntry,
  MissedItem,
  QuestionMastery,
  SessionRecord,
  SyllabusMastery,
  User,
} from '../types';

const PREFIX = 'bl2_';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* quota / private mode */
  }
}

export const Storage = {
  getUser(): User | null {
    return read<User | null>('user', null);
  },
  setUser(user: User | null) {
    if (!user) localStorage.removeItem(PREFIX + 'user');
    else write('user', user);
  },
  getSettings(): AppSettings {
    return read<AppSettings>('settings', {
      examId: 'or',
      dark: true,
      calculator: 'hp35s-rpn',
      difficulty: 5,
    });
  },
  setSettings(settings: AppSettings) {
    write('settings', settings);
  },
  getMastery(userId: string): QuestionMastery[] {
    return read<QuestionMastery[]>('mastery_' + userId, []);
  },
  setMastery(userId: string, items: QuestionMastery[]) {
    write('mastery_' + userId, items);
  },
  getSyllabus(userId: string): SyllabusMastery[] {
    return read<SyllabusMastery[]>('syllabus_' + userId, []);
  },
  setSyllabus(userId: string, items: SyllabusMastery[]) {
    write('syllabus_' + userId, items);
  },
  getAnswers(userId: string): AnswerRecord[] {
    return read<AnswerRecord[]>('answers_' + userId, []);
  },
  setAnswers(userId: string, items: AnswerRecord[]) {
    write('answers_' + userId, items);
  },
  getSessions(userId: string): SessionRecord[] {
    return read<SessionRecord[]>('sessions_' + userId, []);
  },
  setSessions(userId: string, items: SessionRecord[]) {
    write('sessions_' + userId, items);
  },
  getMissed(userId: string): MissedItem[] {
    return read<MissedItem[]>('missed_' + userId, []);
  },
  setMissed(userId: string, items: MissedItem[]) {
    write('missed_' + userId, items);
  },
  getBinder(userId: string): BinderEntry[] {
    return read<BinderEntry[]>('binder_' + userId, []);
  },
  setBinder(userId: string, items: BinderEntry[]) {
    write('binder_' + userId, items);
  },
  getFlags(userId: string): Array<{ id: string; questionId: string; reason: string; at: number }> {
    return read('flags_' + userId, []);
  },
  setFlags(userId: string, items: Array<{ id: string; questionId: string; reason: string; at: number }>) {
    write('flags_' + userId, items);
  },
};
