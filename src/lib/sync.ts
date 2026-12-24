import type { SupabaseClient } from '@supabase/supabase-js';
import type { AppSettings, BinderEntry, QuestionProgress, QuestionReport, ReportReason, SessionRecord, StudyState } from '../types';
import { CALCULATORS } from './keystrokes';
import { defaultSettings, Storage } from './storage';
import { scheduleSm2 } from './srs';

// ---------- Reading untrusted state: a database row or a backup file ----------

const EXAMS = ['fs', 'ps', 'or'];
const REASONS: ReportReason[] = ['wording', 'outdated', 'answer', 'diagram', 'other'];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isDate = (value: unknown): value is string => typeof value === 'string' && !Number.isNaN(Date.parse(value));
const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0;
const text = (value: unknown): string => (typeof value === 'string' ? value : '');
const number = (value: unknown, fallback: number): number =>
  (typeof value === 'number' && Number.isFinite(value) ? value : fallback);

function readProgress(value: unknown): QuestionProgress | null {
  if (!isRecord(value)) return null;
  const { questionId, examId, attempts, correct, dueAt, lastSeenAt } = value;
  if (typeof questionId !== 'string' || !questionId || !EXAMS.includes(examId as string)) return null;
  if (!isCount(attempts) || !isCount(correct) || correct > attempts || !isDate(lastSeenAt)) return null;
  return {
    questionId,
    examId: examId as QuestionProgress['examId'],
    attempts,
    correct,
    confidence: number(value.confidence, 3),
    ease: number(value.ease, 2.5),
    intervalDays: number(value.intervalDays, 1),
    repetitions: number(value.repetitions, 0),
    dueAt: isDate(dueAt) ? dueAt : lastSeenAt,
    lastQuality: number(value.lastQuality, 0),
    lastSeenAt,
    missed: value.missed === true,
  };
}

const ids = (value: unknown): string[] =>
  (Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === 'string' && id !== ''))] : []);

/** An unknown mode is kept: dropping it would delete a newer version's sessions from the account. */
function readSession(value: unknown): SessionRecord | null {
  if (!isRecord(value)) return null;
  const { id, examId, mode, topicId, startedAt, endedAt, durationSeconds, total, correct, missedQuestionIds } = value;
  if (typeof id !== 'string' || !id || typeof mode !== 'string' || !isDate(startedAt)) return null;
  if (examId !== 'all' && !EXAMS.includes(examId as string)) return null;
  if (!isCount(total) || !isCount(correct) || correct > total) return null;
  return {
    id,
    examId: examId as SessionRecord['examId'],
    mode: mode as SessionRecord['mode'],
    ...(typeof topicId === 'string' && { topicId }),
    startedAt,
    ...(isDate(endedAt) && { endedAt }),
    ...(isCount(durationSeconds) && { durationSeconds }),
    total,
    correct,
    ...(Array.isArray(missedQuestionIds) && { missedQuestionIds: ids(missedQuestionIds) }),
  };
}

function readReport(value: unknown): QuestionReport | null {
  if (!isRecord(value)) return null;
  const { id, questionId, reason, note, createdAt, resolved } = value;
  if (typeof id !== 'string' || !id || typeof questionId !== 'string' || !questionId || !isDate(createdAt)) return null;
  return {
    id,
    questionId,
    reason: REASONS.find((known) => known === reason) ?? 'other',
    note: text(note),
    createdAt,
    ...(resolved === true && { resolved }),
  };
}

function readSettings(value: unknown): Partial<AppSettings> {
  if (!isRecord(value)) return {};
  const settings: Partial<AppSettings> = {};
  if (typeof value.displayName === 'string') settings.displayName = value.displayName;
  const calculator = CALCULATORS.find((c) => c.id === value.calculator);
  if (calculator) settings.calculator = calculator.id;
  if (value.selectedExam === 'all' || EXAMS.includes(value.selectedExam as string)) {
    settings.selectedExam = value.selectedExam as AppSettings['selectedExam'];
  }
  return settings;
}

/**
 * Keeps every well-formed record and drops the rest, so one bad entry cannot cost the others.
 * Bookmarks and reports sit at the top level of a backup and inside `settings` in a database row; see `toRow`.
 */
export function readStudyState(value: unknown): StudyState {
  const source = isRecord(value) ? value : {};
  const packed = isRecord(source.settings) ? source.settings : {};
  const reports = source.questionReports ?? packed.questionReports;
  const progress = Object.values(isRecord(source.progress) ? source.progress : {})
    .map(readProgress)
    .filter((record) => record !== null);
  const binder = Object.entries(isRecord(source.binder) ? source.binder : {})
    .filter((pair): pair is [string, Record<string, unknown>] => isRecord(pair[1]))
    .map(([authorityId, entry]) => ({ authorityId, binder: text(entry.binder), tab: text(entry.tab), notes: text(entry.notes) }));
  const sessions = (Array.isArray(source.sessions) ? source.sessions : [])
    .map(readSession)
    .filter((record) => record !== null);
  return {
    progress: Object.fromEntries(progress.map((p) => [Storage.progressKey(p.examId, p.questionId), p])),
    sessions,
    binder: Object.fromEntries(binder.map((entry) => [entry.authorityId, entry])),
    settings: readSettings(source.settings),
    theme: source.theme === 'light' || source.theme === 'dark' ? source.theme : 'system',
    savedQuestionIds: ids(source.savedQuestionIds ?? packed.savedQuestionIds),
    questionReports: (Array.isArray(reports) ? reports : []).map(readReport).filter((report) => report !== null),
  };
}

// ---------- Merging ----------

/**
 * The parts of a state that carry no timestamp, as they stood when this browser last matched the account.
 * Comparing against it tells "changed here" from "changed on another device".
 * Without `savedQuestionIds`, bookmarks are only added, never removed.
 */
export type SyncBase = Pick<StudyState, 'binder' | 'settings' | 'theme'> & Partial<Pick<StudyState, 'savedQuestionIds'>>;

const time = (iso: string | undefined): number => (iso ? Date.parse(iso) || 0 : 0);

function newerProgress(local: QuestionProgress, remote: QuestionProgress): QuestionProgress {
  if (local.attempts !== remote.attempts) return local.attempts > remote.attempts ? local : remote;
  return time(remote.lastSeenAt) > time(local.lastSeenAt) ? remote : local;
}

function mergeProgress(local: StudyState['progress'], remote: StudyState['progress']): StudyState['progress'] {
  const merged = { ...remote };
  for (const [key, record] of Object.entries(local)) {
    merged[key] = Object.hasOwn(remote, key) ? newerProgress(record, remote[key]) : record;
  }
  return merged;
}

/** One session seen twice: the finished copy wins, then the longer one. */
function fullerSession(a: SessionRecord, b: SessionRecord): SessionRecord {
  if (time(a.endedAt) !== time(b.endedAt)) return time(a.endedAt) > time(b.endedAt) ? a : b;
  return b.total > a.total ? b : a;
}

function mergeSessions(local: SessionRecord[], remote: SessionRecord[]): SessionRecord[] {
  const byId = new Map<string, SessionRecord>();
  for (const session of [...local, ...remote]) {
    const seen = byId.get(session.id);
    byId.set(session.id, seen ? fullerSession(seen, session) : session);
  }
  return [...byId.values()].sort((a, b) => time(b.startedAt) - time(a.startedAt) || a.id.localeCompare(b.id));
}

/**
 * A bookmark held by one side only was either added there or removed on the other; `base` tells which.
 * The account's order comes first, so two devices settle on one order instead of trading rewrites.
 */
function mergeSaved(local: string[], remote: string[], base: string[] = []): string[] {
  return [...new Set([...remote, ...local])]
    .filter((id) => (local.includes(id) && remote.includes(id)) || !base.includes(id));
}

/** A report never changes once made, except to be resolved, and resolved on either side stays resolved. */
function mergeReports(local: QuestionReport[], remote: QuestionReport[]): QuestionReport[] {
  const byId = new Map(remote.map((report) => [report.id, report]));
  for (const report of local) {
    if (!byId.has(report.id) || report.resolved) byId.set(report.id, report);
  }
  return [...byId.values()].sort((a, b) => time(b.createdAt) - time(a.createdAt) || a.id.localeCompare(b.id));
}

/** Takes the side that changed since `base`. With no base, or when both changed, `settle` decides. */
function pick<T>(local: T, remote: T, base: T | undefined, settle: () => T): T {
  if (local === remote) return local;
  if (base !== undefined) {
    if (local === base) return remote;
    if (remote === base) return local;
  }
  return settle();
}

function mergeBinder(local: StudyState['binder'], remote: StudyState['binder'], base?: StudyState['binder']): StudyState['binder'] {
  const merged: [string, BinderEntry][] = [...new Set([...Object.keys(remote), ...Object.keys(local)])].map((authorityId) => {
    const field = (name: 'binder' | 'tab' | 'notes') => {
      const mine = local[authorityId]?.[name] ?? '';
      const theirs = remote[authorityId]?.[name] ?? '';
      return pick(mine, theirs, base && (base[authorityId]?.[name] ?? ''), () => (mine.trim() ? mine : theirs));
    };
    return [authorityId, { authorityId, binder: field('binder'), tab: field('tab'), notes: field('notes') }];
  });
  return Object.fromEntries(merged);
}

function mergeSettings(local: Partial<AppSettings>, remote: Partial<AppSettings>, base?: Partial<AppSettings>): Partial<AppSettings> {
  const field = <K extends keyof AppSettings>(name: K): AppSettings[K] => {
    const mine = local[name] ?? defaultSettings[name];
    const theirs = remote[name] ?? defaultSettings[name];
    const customized = theirs !== defaultSettings[name] && theirs !== '';
    return pick(mine, theirs, base && (base[name] ?? defaultSettings[name]), () => (customized ? theirs : mine));
  };
  return { displayName: field('displayName'), calculator: field('calculator'), selectedExam: field('selectedExam') };
}

/**
 * Joins this browser's state with an account's (or a backup's) without losing an answer from either.
 * Pure: neither input is changed.
 */
export function mergeStudyState(local: StudyState, remote: StudyState, base?: SyncBase): StudyState {
  return {
    progress: mergeProgress(local.progress, remote.progress),
    sessions: mergeSessions(local.sessions, remote.sessions),
    binder: mergeBinder(local.binder, remote.binder, base?.binder),
    settings: mergeSettings(local.settings, remote.settings, base?.settings),
    theme: pick(local.theme, remote.theme, base?.theme, () => (remote.theme === 'system' ? local.theme : remote.theme)),
    savedQuestionIds: mergeSaved(local.savedQuestionIds, remote.savedQuestionIds, base?.savedQuestionIds),
    questionReports: mergeReports(local.questionReports, remote.questionReports),
  };
}

function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (!isRecord(value)) return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]));
}

/** Compares by content. Postgres reorders jsonb keys, so the raw strings never match. */
export function sameState(a: StudyState, b: StudyState): boolean {
  const comparable = (state: StudyState) =>
    JSON.stringify(canonical({ ...state, settings: { ...defaultSettings, ...state.settings } }));
  return comparable(a) === comparable(b);
}

// ---------- Which account this browser's data belongs to ----------

const OWNER_KEY = 'bl2_sync';

export interface SyncOwner {
  userId: string;
  /** Last time this browser matched the account, or the moment of sign-out. Later activity is guest activity. */
  at: string;
  base: SyncBase;
  /**
   * Everything in this browser that belongs to the account. Guest work is the difference from this snapshot.
   * Taken on every sync, because a session can also expire or be replaced without a sign-out.
   */
  held: StudyState;
}

export function readOwner(): SyncOwner | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(OWNER_KEY) ?? 'null');
    if (!isRecord(saved) || typeof saved.userId !== 'string' || !isDate(saved.at)) return null;
    const { binder, settings, theme, savedQuestionIds } = readStudyState(saved.base);
    const held = isRecord(saved.held) ? readStudyState(saved.held) : readStudyState(saved.base);
    return { userId: saved.userId, at: saved.at, base: { binder, settings, theme, savedQuestionIds }, held };
  } catch {
    return null;
  }
}

function saveOwner(userId: string, { binder, settings, theme, savedQuestionIds }: SyncBase, held: StudyState): void {
  const owner: SyncOwner = { userId, at: new Date().toISOString(), base: { binder, settings, theme, savedQuestionIds }, held };
  localStorage.setItem(OWNER_KEY, JSON.stringify(owner));
}

/** Everything studied after this moment, until the next sign-in, counts as guest activity. */
export function markSignedOut(): void {
  const owner = readOwner();
  if (owner) saveOwner(owner.userId, owner.base, Storage.getStudyState());
}

/** Guest answers on a question the previous account already tried: keep only the new attempts. */
function guestProgress(local: QuestionProgress, prior: QuestionProgress | undefined, since: string): QuestionProgress | null {
  if (!prior) return time(local.lastSeenAt) > time(since) ? local : null;
  const attempts = local.attempts - prior.attempts;
  if (attempts <= 0) return null;
  const correct = Math.min(attempts, Math.max(0, local.correct - prior.correct));
  const scheduled = scheduleSm2(null, local.lastQuality, new Date(local.lastSeenAt));
  return {
    ...local,
    attempts,
    correct,
    missed: correct < attempts,
    ease: scheduled.ease,
    intervalDays: scheduled.intervalDays,
    repetitions: scheduled.repetitions,
    dueAt: scheduled.dueAt,
  };
}

/** Only the binder fields a guest actually changed. Unchanged fields from the previous account stay behind. */
function guestBinder(local: StudyState['binder'], held: StudyState['binder']): StudyState['binder'] {
  const next: StudyState['binder'] = {};
  for (const [authorityId, entry] of Object.entries(local)) {
    const was = held[authorityId];
    if (!was) {
      if (entry.binder || entry.tab || entry.notes) next[authorityId] = entry;
      continue;
    }
    const binder = entry.binder !== was.binder ? entry.binder : '';
    const tab = entry.tab !== was.tab ? entry.tab : '';
    const notes = entry.notes !== was.notes ? entry.notes : '';
    if (entry.binder !== was.binder || entry.tab !== was.tab || entry.notes !== was.notes) {
      next[authorityId] = { authorityId, binder, tab, notes };
    }
  }
  return next;
}

/**
 * What a guest added after another account signed out of this browser. Without this, the next person to
 * sign in on a shared computer would have the last person's answers merged into their account for good.
 * Cumulative counts and unchanged binder fields stay with the previous account; only the guest's own
 * delta is offered to the next one.
 */
export function guestActivitySince(local: StudyState, owner: SyncOwner): StudyState {
  const after = (iso: string) => time(iso) > time(owner.at);
  const held = owner.held;
  const settings = { ...defaultSettings, ...local.settings };
  const before = { ...defaultSettings, ...held.settings };
  const progress: StudyState['progress'] = {};
  for (const [key, record] of Object.entries(local.progress)) {
    const guest = guestProgress(record, held.progress[key], owner.at);
    if (guest) progress[key] = guest;
  }
  const heldSessions = new Set(held.sessions.map((session) => session.id));
  const heldReports = new Set(held.questionReports.map((report) => report.id));
  return {
    progress,
    sessions: local.sessions.filter((session) => !heldSessions.has(session.id) && after(session.startedAt)),
    binder: guestBinder(local.binder, held.binder),
    settings: {
      displayName: settings.displayName !== before.displayName ? settings.displayName : defaultSettings.displayName,
      calculator: settings.calculator !== before.calculator ? settings.calculator : defaultSettings.calculator,
      selectedExam: settings.selectedExam !== before.selectedExam ? settings.selectedExam : defaultSettings.selectedExam,
    },
    theme: local.theme !== held.theme ? local.theme : 'system',
    savedQuestionIds: local.savedQuestionIds.filter((id) => !held.savedQuestionIds.includes(id)),
    questionReports: local.questionReports.filter((report) => !heldReports.has(report.id) && after(report.createdAt)),
  };
}

// ---------- Keeping an account up to date ----------

export type SyncStatus = 'syncing' | 'synced' | 'offline' | 'error';

const TABLE = 'user_study_state';
const COLUMNS = 'progress, sessions, binder, settings, theme, updated_at';
const DEBOUNCE_MS = 800;
const RETRY_MS = 30_000;
/** Coming back to the tab checks for work from other devices, but not more often than this. */
const REFRESH_MS = 15_000;
/** A stale `updated_at` means another device wrote; re-pull and merge this many times. */
const WRITE_ATTEMPTS = 4;

/**
 * Bookmarks and reports travel inside the `settings` jsonb. The table has no columns for them, and one
 * unknown column in a write makes the server refuse the whole row, which would stop sync for everyone.
 */
export function toRow({ savedQuestionIds, questionReports, settings, ...columns }: StudyState) {
  return { ...columns, settings: { ...settings, savedQuestionIds, questionReports } };
}

/**
 * A tab still running an older version writes `settings` without bookmarks. That is not the user removing
 * them, so such a row must not be compared against the last synced copy.
 */
function baseFor(row: unknown, base: SyncBase): SyncBase {
  const carriesSaved = isRecord(row) && isRecord(row.settings) && Array.isArray(row.settings.savedQuestionIds);
  return carriesSaved ? base : { ...base, savedQuestionIds: undefined };
}

/**
 * Syncs one signed-in user. The browser copy is always written first by `Storage`; this only follows it.
 *
 * Every pass reads the account, merges, then writes only if `updated_at` is still the value that was
 * read. A plain upsert would drop whatever another device saved in between, even after a fresh read.
 */
export class StudySync {
  private timer: ReturnType<typeof setTimeout> | undefined;
  private running: Promise<boolean> | null = null;
  private again = false;
  private applying = false;
  private stopped = false;
  private lastSynced = 0;
  private cleanup: (() => void)[] = [];

  constructor(
    private readonly client: SupabaseClient,
    private readonly userId: string,
    private readonly onStatus: (status: SyncStatus) => void,
  ) {}

  start(): void {
    const onOffline = () => this.report('offline');
    const onOnline = () => void this.sync();
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (this.timer) void this.sync();
      } else if (Date.now() - this.lastSynced > REFRESH_MS) {
        void this.sync();
      }
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisibility);
    this.cleanup = [
      () => window.removeEventListener('offline', onOffline),
      () => window.removeEventListener('online', onOnline),
      () => document.removeEventListener('visibilitychange', onVisibility),
      Storage.subscribe(() => { if (!this.applying) this.schedule(); }),
    ];
    void this.sync();
  }

  stop(): void {
    this.stopped = true;
    clearTimeout(this.timer);
    for (const undo of this.cleanup) undo();
  }

  private report(status: SyncStatus): void {
    if (!this.stopped) this.onStatus(status);
  }

  private schedule(): void {
    if (navigator.onLine) this.report('syncing');
    this.sleep(DEBOUNCE_MS);
  }

  private sleep(ms: number): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.sync(), ms);
  }

  /** Resolves true once everything saved in this browser is in the account. */
  sync(): Promise<boolean> {
    clearTimeout(this.timer);
    this.timer = undefined;
    if (this.running) {
      this.again = true;
      return this.running;
    }
    this.running = this.run().finally(() => { this.running = null; });
    return this.running;
  }

  private async run(): Promise<boolean> {
    let status: SyncStatus;
    do {
      this.again = false;
      this.report(navigator.onLine ? 'syncing' : 'offline');
      status = navigator.onLine ? await this.pass() : 'offline';
    } while (this.again && status === 'synced' && !this.stopped);
    if (this.stopped) return false;
    if (status === 'synced') this.lastSynced = Date.now();
    else if (!this.timer) this.sleep(RETRY_MS);
    // An edit made during the last request is still waiting for its own pass.
    this.report(status === 'synced' && this.timer ? 'syncing' : status);
    return status === 'synced' && !this.timer;
  }

  private async pass(): Promise<SyncStatus> {
    try {
      for (let attempt = 0; attempt < WRITE_ATTEMPTS; attempt += 1) {
        const pulled = await this.client.from(TABLE).select(COLUMNS).eq('user_id', this.userId).retry(false).maybeSingle();
        if (this.stopped) return 'offline';
        if (pulled.error) return failure(pulled.status);
        const remote = pulled.data ? readStudyState(pulled.data) : null;
        const remoteUpdatedAt = typeof pulled.data?.updated_at === 'string' ? pulled.data.updated_at : null;
        if (remote && !remoteUpdatedAt) return 'error';

        // No await between reading this browser's state and writing the merge, so an edit cannot slip between.
        const owner = readOwner();
        const saved = Storage.getStudyState();
        const foreign = owner !== null && owner.userId !== this.userId;
        const local = foreign ? guestActivitySince(saved, owner) : saved;
        const base = remote && owner && !foreign ? baseFor(pulled.data, owner.base) : undefined;
        const merged = remote ? mergeStudyState(local, remote, base) : local;
        if (!sameState(saved, merged)) this.apply(merged);
        // Claim the guest's work before writing: once applied, a retry would subtract the last account from it again.
        if (remote || foreign) saveOwner(this.userId, remote ?? readStudyState(null), merged);

        if (!remote || !sameState(remote, merged)) {
          const written = await this.write(merged, remote ? remoteUpdatedAt : null);
          if (written === 'conflict') continue;
          if (written !== 'ok') return written;
        }
        if (this.stopped) return 'offline';
        saveOwner(this.userId, merged, merged);
        return 'synced';
      }
      return 'error';
    } catch {
      return 'error';
    }
  }

  /**
   * Writes `merged` only when the row is still the one we read. `null` remoteUpdatedAt means insert.
   * A unique conflict on insert, or 0 rows on update, is a conflict: the caller re-pulls and retries.
   */
  private async write(merged: StudyState, remoteUpdatedAt: string | null): Promise<SyncStatus | 'ok' | 'conflict'> {
    if (remoteUpdatedAt) {
      const pushed = await this.client.from(TABLE)
        .update(toRow(merged))
        .eq('user_id', this.userId)
        .eq('updated_at', remoteUpdatedAt)
        .select('updated_at')
        .maybeSingle();
      if (pushed.error) return failure(pushed.status);
      return pushed.data ? 'ok' : 'conflict';
    }
    const inserted = await this.client.from(TABLE)
      .insert({ user_id: this.userId, ...toRow(merged) })
      .select('updated_at')
      .maybeSingle();
    if (inserted.error) return conflict(inserted.error, inserted.status) ? 'conflict' : failure(inserted.status);
    return 'ok';
  }

  private apply(state: StudyState): void {
    this.applying = true;
    try {
      Storage.replaceStudyState(state);
    } finally {
      this.applying = false;
    }
  }
}

/** supabase-js reports a request that never reached the server as status 0. */
function failure(status: number): SyncStatus {
  return status === 0 || !navigator.onLine ? 'offline' : 'error';
}

function conflict(error: { code?: string }, status: number): boolean {
  return status === 409 || error.code === '23505';
}
