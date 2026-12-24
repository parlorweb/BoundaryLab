// @vitest-environment jsdom
import type { SupabaseClient } from '@supabase/supabase-js';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { authMessage, continueWithGoogle, isEmail, takeRedirectError } from '../src/lib/auth';
import { createBackup, importBackup, parseBackup } from '../src/lib/backup';
import { defaultSettings, Storage } from '../src/lib/storage';
import { supabase, supabaseConfig } from '../src/lib/supabase';
import {
  guestActivitySince, markSignedOut, mergeStudyState, readOwner, readStudyState, sameState, StudySync, toRow, type SyncStatus,
} from '../src/lib/sync';
import type { BinderEntry, ExamId, QuestionProgress, QuestionReport, SessionRecord, StudyState } from '../src/types';

const T1 = '2026-12-01T10:00:00.000Z';
const T2 = '2026-12-02T10:00:00.000Z';
const T3 = '2026-12-03T10:00:00.000Z';

function answered(questionId: string, attempts: number, lastSeenAt = T1, extra: Partial<QuestionProgress> = {}): QuestionProgress {
  return {
    questionId, examId: 'or', attempts, correct: 0, confidence: 3, ease: 2.5, intervalDays: 1,
    repetitions: 0, dueAt: lastSeenAt, lastQuality: 2, lastSeenAt, missed: true, ...extra,
  };
}
const progress = (...records: QuestionProgress[]) =>
  Object.fromEntries(records.map((r) => [Storage.progressKey(r.examId, r.questionId), r]));
const session = (id: string, startedAt: string, extra: Partial<SessionRecord> = {}): SessionRecord =>
  ({ id, examId: 'or', mode: 'mcq', startedAt, total: 5, correct: 3, ...extra });
const report = (id: string, createdAt = T1, extra: Partial<QuestionReport> = {}): QuestionReport =>
  ({ id, questionId: 'q1', reason: 'wording', note: '', createdAt, ...extra });
const entry = (authorityId: string, binder = '', tab = '', notes = ''): BinderEntry => ({ authorityId, binder, tab, notes });
const binder = (...entries: BinderEntry[]) => Object.fromEntries(entries.map((e) => [e.authorityId, e]));
const state = (parts: Partial<StudyState> = {}): StudyState =>
  ({ progress: {}, sessions: [], binder: {}, settings: { ...defaultSettings }, theme: 'system', savedQuestionIds: [], questionReports: [], ...parts });

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => undefined, removeEventListener: () => undefined }));
  vi.stubGlobal('scrollTo', () => undefined);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('mergeStudyState: progress', () => {
  const merge = (a: QuestionProgress, b: QuestionProgress) =>
    mergeStudyState(state({ progress: progress(a) }), state({ progress: progress(b) })).progress['or:q1'];

  it('keeps the record with more attempts, even when the other is newer', () => {
    const more = answered('q1', 4, T1);
    const newer = answered('q1', 2, T3);
    expect(merge(more, newer)).toEqual(more);
    expect(merge(newer, more)).toEqual(more);
  });

  it('breaks a tie in attempts with the newer lastSeenAt', () => {
    const older = answered('q1', 2, T1);
    const newer = answered('q1', 2, T2, { correct: 2, missed: false });
    expect(merge(older, newer)).toEqual(newer);
    expect(merge(newer, older)).toEqual(newer);
  });

  it('keeps the local record on an exact tie, and beats an unreadable date', () => {
    const local = answered('q1', 2, T1, { confidence: 5 });
    expect(merge(local, answered('q1', 2, T1))).toEqual(local);
    expect(merge(answered('q1', 2, 'not a date'), local)).toEqual(local);
  });

  it('keeps every answered question from both sides', () => {
    const local = state({ progress: progress(answered('q1', 1), answered('q2', 1)) });
    const remote = state({ progress: progress(answered('q2', 3), answered('q3', 1)) });
    const merged = mergeStudyState(local, remote).progress;
    expect(Object.keys(merged).sort()).toEqual(['or:q1', 'or:q2', 'or:q3']);
    expect(merged['or:q2'].attempts).toBe(3);
    expect(Object.keys(mergeStudyState(local, state()).progress)).toHaveLength(2);
    expect(Object.keys(mergeStudyState(state(), remote).progress)).toHaveLength(2);
  });

  it('keeps one question separate per exam', () => {
    const merged = mergeStudyState(
      state({ progress: progress(answered('q1', 5, T1, { examId: 'fs' })) }),
      state({ progress: progress(answered('q1', 1, T1, { examId: 'ps' })) }),
    ).progress;
    expect(merged['fs:q1'].attempts).toBe(5);
    expect(merged['ps:q1'].attempts).toBe(1);
  });
});

describe('mergeStudyState: sessions', () => {
  it('joins by id, newest first, without duplicates', () => {
    const merged = mergeStudyState(
      state({ sessions: [session('a', T1), session('c', T3)] }),
      state({ sessions: [session('b', T2), session('a', T1)] }),
    ).sessions;
    expect(merged.map((s) => s.id)).toEqual(['c', 'b', 'a']);
  });

  it('keeps the finished copy of a session seen half done', () => {
    const open = session('a', T1, { total: 2 });
    const done = session('a', T1, { total: 5, endedAt: T2 });
    expect(mergeStudyState(state({ sessions: [open] }), state({ sessions: [done] })).sessions).toEqual([done]);
    expect(mergeStudyState(state({ sessions: [done] }), state({ sessions: [open] })).sessions).toEqual([done]);
  });
});

describe('mergeStudyState: saved questions', () => {
  const merge = (local: string[], remote: string[], base?: string[]) => mergeStudyState(
    state({ savedQuestionIds: local }), state({ savedQuestionIds: remote }), base && { ...state(), savedQuestionIds: base },
  ).savedQuestionIds;

  it('joins both sides without duplicates when there is no last synced copy', () => {
    expect(merge(['a', 'b'], ['b', 'c'])).toEqual(['b', 'c', 'a']);
  });

  it('lets a removal on either side stand, and keeps additions from both', () => {
    expect(merge(['b', 'mine'], ['a', 'b'], ['a', 'b'])).toEqual(['b', 'mine']);
    expect(merge(['a', 'b'], ['b', 'theirs'], ['a', 'b'])).toEqual(['b', 'theirs']);
  });

  it('settles on the account order, so two devices do not keep rewriting it', () => {
    const account = merge(['a', 'b'], ['b', 'c'], ['b']);
    expect(merge(['b', 'c'], account, ['b', 'c'])).toEqual(account);
  });
});

describe('mergeStudyState: question reports', () => {
  const merge = (local: QuestionReport[], remote: QuestionReport[]) =>
    mergeStudyState(state({ questionReports: local }), state({ questionReports: remote })).questionReports;

  it('joins by id, newest first', () => {
    expect(merge([report('a', T1), report('c', T3)], [report('b', T2), report('a', T1)]).map((r) => r.id)).toEqual(['c', 'b', 'a']);
  });

  it('keeps a report resolved once either side resolved it', () => {
    const done = report('a', T1, { resolved: true });
    expect(merge([done], [report('a')])).toEqual([done]);
    expect(merge([report('a')], [done])).toEqual([done]);
  });
});

describe('mergeStudyState: binder', () => {
  it('fills blanks from either side, field by field', () => {
    const merged = mergeStudyState(
      state({ binder: binder(entry('ors-92', 'Blue', '', 'p. 4'), entry('wattles', 'Red')) }),
      state({ binder: binder(entry('ors-92', '', 'Tab 2'), entry('ocrs', '', 'Tab 9')) }),
    ).binder;
    expect(merged['ors-92']).toEqual(entry('ors-92', 'Blue', 'Tab 2', 'p. 4'));
    expect(merged.wattles.binder).toBe('Red');
    expect(merged.ocrs.tab).toBe('Tab 9');
  });

  it('never lets a blank replace a value, and keeps what was typed here when both differ', () => {
    const typed = state({ binder: binder(entry('ors-92', 'Blue')) });
    const blank = state({ binder: binder(entry('ors-92', '  ')) });
    expect(mergeStudyState(typed, blank).binder['ors-92'].binder).toBe('Blue');
    expect(mergeStudyState(blank, typed).binder['ors-92'].binder).toBe('Blue');
    expect(mergeStudyState(typed, state({ binder: binder(entry('ors-92', 'Green')) })).binder['ors-92'].binder).toBe('Blue');
  });

  it('uses the last synced copy to let a cleared field stay cleared', () => {
    const was = state({ binder: binder(entry('ors-92', 'Blue', 'Tab 2')) });
    const cleared = state({ binder: binder(entry('ors-92', '', 'Tab 2')) });
    expect(mergeStudyState(cleared, was, was).binder['ors-92'].binder).toBe('');
    expect(mergeStudyState(was, cleared, was).binder['ors-92'].binder).toBe('');
  });
});

describe('mergeStudyState: settings and theme', () => {
  it('prefers each account setting that was customized, and keeps the rest from here', () => {
    const merged = mergeStudyState(
      state({ settings: { displayName: 'Local', calculator: 'casio', selectedExam: 'fs' }, theme: 'light' }),
      state({ settings: { ...defaultSettings, displayName: 'Tony' }, theme: 'dark' }),
    );
    expect(merged.settings).toEqual({ displayName: 'Tony', calculator: 'casio', selectedExam: 'fs' });
    expect(merged.theme).toBe('dark');
  });

  it('keeps local values when the account row is new', () => {
    const local = state({ settings: { displayName: 'Tony', calculator: 'ti36x', selectedExam: 'all' }, theme: 'dark' });
    const merged = mergeStudyState(local, readStudyState({ settings: {}, theme: 'system' }));
    expect(merged.settings).toEqual(local.settings);
    expect(merged.theme).toBe('dark');
  });

  it('keeps a change made just before closing the tab', () => {
    const synced = state({ settings: { ...defaultSettings, calculator: 'casio' }, theme: 'dark' });
    const changed = state({ settings: { ...defaultSettings, calculator: 'ti36x' }, theme: 'light' });
    const merged = mergeStudyState(changed, synced, synced);
    expect(merged.settings.calculator).toBe('ti36x');
    expect(merged.theme).toBe('light');
  });

  it('lets another device return a setting to its default', () => {
    const synced = state({ settings: { ...defaultSettings, calculator: 'casio' }, theme: 'dark' });
    const merged = mergeStudyState(synced, state(), synced);
    expect(merged.settings.calculator).toBe(defaultSettings.calculator);
    expect(merged.theme).toBe('system');
  });
});

describe('mergeStudyState: general', () => {
  const a = () => state({ progress: progress(answered('q1', 2)), sessions: [session('a', T1)], binder: binder(entry('ors-92', 'Blue')) });
  const b = () => state({ progress: progress(answered('q1', 3)), sessions: [session('b', T2)], binder: binder(entry('ors-92', '', 'T')) });

  it('does not change its inputs', () => {
    const [left, right] = [a(), b()];
    mergeStudyState(left, right);
    expect(left).toEqual(a());
    expect(right).toEqual(b());
  });

  it('settles: merging again changes nothing', () => {
    const once = mergeStudyState(a(), b());
    expect(sameState(mergeStudyState(once, b()), once)).toBe(true);
    expect(sameState(mergeStudyState(a(), once), once)).toBe(true);
  });
});

describe('state saved by an older version', () => {
  const old = { progress: progress(answered('q1', 2)), sessions: [session('a', T1)], binder: {}, settings: { ...defaultSettings }, theme: 'dark' };

  it('reads as having no bookmarks or reports', () => {
    expect(readStudyState(old)).toEqual(state({ progress: old.progress, sessions: old.sessions, theme: 'dark' }));
    expect(parseBackup(JSON.stringify({ app: 'boundarylab', version: 1, ...old }))).toMatchObject({ savedQuestionIds: [], questionReports: [] });
    Storage.saveProgress(old.progress);
    expect(Storage.getStudyState()).toMatchObject({ savedQuestionIds: [], questionReports: [] });
  });

  it('keeps bookmarks and reports here when an old backup is imported', () => {
    Storage.saveSavedQuestionIds(['q1']);
    Storage.saveQuestionReports([report('r')]);
    importBackup(JSON.stringify({ app: 'boundarylab', version: 1, ...old }));
    expect(Storage.getSavedQuestionIds()).toEqual(['q1']);
    expect(Storage.getQuestionReports()).toEqual([report('r')]);
  });
});

describe('database row', () => {
  it('uses only the columns the table has, and reads back the same', () => {
    const full = state({ savedQuestionIds: ['q2', 'q1'], questionReports: [report('r', T1, { note: 'n' })], sessions: [session('a', T1)] });
    const row = toRow(full);
    expect(Object.keys(row).sort()).toEqual(['binder', 'progress', 'sessions', 'settings', 'theme']);
    expect(readStudyState(JSON.parse(JSON.stringify(row)))).toEqual(full);
  });
});

describe('backup file', () => {
  it('round-trips a full state', () => {
    const full = state({
      progress: progress(answered('q1', 2)), binder: binder(entry('ors-92', 'Blue', 'T', 'n')),
      sessions: [session('a', T1, { endedAt: T2, topicId: 'or1', durationSeconds: 192, missedQuestionIds: ['q1', 'q2'] })],
      savedQuestionIds: ['q2', 'q1'],
      questionReports: [report('r2', T2, { reason: 'diagram', note: 'North arrow', resolved: true }), report('r1')],
      settings: { displayName: 'Tony', calculator: 'casio', selectedExam: 'all' }, theme: 'dark',
    });
    expect(parseBackup(createBackup(full))).toEqual(full);
  });

  it.each([
    ['text that is not JSON', 'hello', /not readable JSON/],
    ['an empty file', '', /not readable JSON/],
    ['null', 'null', /not a BoundaryLab backup/],
    ['an array', '[]', /not a BoundaryLab backup/],
    ['some other JSON', '{"progress":{}}', /not a BoundaryLab backup/],
    ['progress of the wrong shape', '{"app":"boundarylab","version":1,"progress":[]}', /not a BoundaryLab backup/],
    ['a newer format', '{"app":"boundarylab","version":2,"progress":{}}', /newer version/],
    ['only unreadable answers', '{"app":"boundarylab","version":1,"progress":{"or:q1":{"attempts":"many"}}}', /damaged/],
  ])('refuses %s and leaves progress alone', (_name, contents, message) => {
    Storage.saveProgress(progress(answered('q1', 2)));
    expect(() => importBackup(contents)).toThrow(message);
    expect(Storage.getProgress()).toEqual(progress(answered('q1', 2)));
  });

  it('drops malformed records and keeps the good ones', () => {
    const read = readStudyState({
      progress: { good: answered('q1', 2), exam: { ...answered('q2', 1), examId: 'xx' }, negative: answered('q3', -1), text: 'no' },
      sessions: [
        session('a', T1, { missedQuestionIds: ['q1', 7 as never] }), { id: 5 }, null,
        session('over', T1, { correct: 6 }), session('exam', T1, { examId: 'xx' as never }),
        session('newer-mode', T1, { mode: 'flashcards' as never }),
      ],
      savedQuestionIds: ['q1', 5, 'q1', ''],
      questionReports: [report('r'), { id: 'no-question' }, null, report('odd', T1, { reason: 'new' as never })],
      binder: { 'ors-92': { binder: 'Blue', tab: 7 }, bad: 'no' },
      settings: { displayName: 9, calculator: 'abacus', selectedExam: 'fs' },
      theme: 'neon',
    });
    expect(Object.keys(read.progress)).toEqual(['or:q1']);
    expect(read.sessions.map((s) => s.id)).toEqual(['a', 'newer-mode']);
    expect(read.sessions[0].missedQuestionIds).toEqual(['q1']);
    expect(read.savedQuestionIds).toEqual(['q1']);
    expect(read.questionReports.map((r) => [r.id, r.reason])).toEqual([['r', 'wording'], ['odd', 'other']]);
    expect(read.binder).toEqual(binder(entry('ors-92', 'Blue')));
    expect(read.settings).toEqual({ selectedExam: 'fs' });
    expect(read.theme).toBe('system');
  });

  it('never replaces newer answers with an old backup', () => {
    const now = progress(answered('q1', 5, T3), answered('q2', 1, T3));
    Storage.saveProgress(now);
    const old = createBackup(state({ progress: progress(answered('q1', 2, T1), answered('q3', 1, T1)) }));
    expect(importBackup(old)).toEqual({ found: 2, updated: 1 });
    expect(Storage.getProgress()).toEqual({ ...now, ...progress(answered('q3', 1, T1)) });
  });

  it('puts everything back when the browser is out of room', () => {
    Storage.saveProgress(progress(answered('q1', 2)));
    const real = Object.getPrototypeOf(localStorage).setItem as Storage['setItem'];
    let writes = 0;
    vi.spyOn(Object.getPrototypeOf(localStorage), 'setItem').mockImplementation(function (this: Storage, key, value) {
      writes += 1;
      if (writes === 2) throw new DOMException('full', 'QuotaExceededError');
      real.call(this, key as string, value as string);
    });
    expect(() => importBackup(createBackup(state({ progress: progress(answered('q2', 1)) })))).toThrow(/no room/);
    expect(Storage.getProgress()).toEqual(progress(answered('q1', 2)));
  });
});

type StoredRow = Partial<Omit<StudyState, 'settings'>> & { settings?: Partial<StudyState['settings'] & StudyState>; updated_at?: string };
const TABLE_COLUMNS = ['user_id', 'progress', 'sessions', 'binder', 'settings', 'theme'];

/** Just enough of supabase-js to hold one table in memory, with `updated_at` checks on write. */
function fakeAccounts(rows: Record<string, StoredRow> = {}) {
  let tick = 0;
  const stamp = () => `2026-12-23T15:00:00.${String(++tick).padStart(3, '0')}Z`;
  const server = { rows, upserts: 0, down: false, onSelect: () => undefined as void };
  const ensure = (id: string) => {
    const row = server.rows[id];
    if (row && !row.updated_at) row.updated_at = stamp();
    return row ?? null;
  };
  const client = {
    from: () => {
      const filters: Record<string, string> = {};
      let action: 'select' | 'insert' | 'update' = 'select';
      let payload: Record<string, unknown> | null = null;
      const run = async () => {
        if (server.down) return { data: null, error: { message: 'down' }, status: 500 };
        const unknown = Object.keys(payload ?? {}).find((column) => !TABLE_COLUMNS.includes(column));
        if (unknown) return { data: null, error: { code: 'PGRST204', message: `no column ${unknown}` }, status: 400 };
        const id = filters.user_id;
        if (action === 'select') {
          const data = structuredClone(ensure(id));
          server.onSelect();
          return { data, error: null, status: 200 };
        }
        if (action === 'insert') {
          const userId = String(payload?.user_id ?? '');
          if (server.rows[userId]) return { data: null, error: { code: '23505', message: 'duplicate' }, status: 409 };
          const { user_id: _userId, ...rest } = payload ?? {};
          server.upserts += 1;
          server.rows[userId] = { ...structuredClone(rest), updated_at: stamp() };
          return { data: { updated_at: server.rows[userId].updated_at }, error: null, status: 201 };
        }
        const current = ensure(id);
        if (!current || (filters.updated_at && current.updated_at !== filters.updated_at)) {
          return { data: null, error: null, status: 200 };
        }
        server.upserts += 1;
        server.rows[id] = { ...structuredClone(payload ?? {}), updated_at: stamp() };
        return { data: { updated_at: server.rows[id].updated_at }, error: null, status: 200 };
      };
      const builder = {
        select: () => builder,
        insert: (row: Record<string, unknown>) => { action = 'insert'; payload = row; return builder; },
        update: (row: Record<string, unknown>) => { action = 'update'; payload = row; return builder; },
        eq: (column: string, value: string) => { filters[column] = value; return builder; },
        retry: () => builder,
        maybeSingle: run,
      };
      return builder;
    },
  } as unknown as SupabaseClient;
  return { server, client };
}

describe('StudySync', () => {
  const running: StudySync[] = [];
  afterEach(() => running.splice(0).forEach((s) => s.stop()));

  function signIn(client: SupabaseClient, id = 'ann') {
    const statuses: SyncStatus[] = [];
    const sync = new StudySync(client, id, (s) => statuses.push(s));
    running.push(sync);
    sync.start();
    return { sync, status: () => statuses.at(-1) };
  }

  it('uploads guest progress to a new account', async () => {
    Storage.saveProgress(progress(answered('q1', 2)));
    const { server, client } = fakeAccounts();
    const { sync, status } = signIn(client);
    expect(await sync.sync()).toBe(true);
    expect(server.rows.ann.progress).toEqual(progress(answered('q1', 2)));
    expect(status()).toBe('synced');
  });

  it('merges guest progress with the account in both places', async () => {
    Storage.saveProgress(progress(answered('q1', 2)));
    const { server, client } = fakeAccounts({ ann: { progress: progress(answered('q2', 4)), theme: 'dark' } });
    await signIn(client).sync.sync();
    expect(Object.keys(server.rows.ann.progress!).sort()).toEqual(['or:q1', 'or:q2']);
    expect(Object.keys(Storage.getProgress()).sort()).toEqual(['or:q1', 'or:q2']);
    expect(Storage.getTheme()).toBe('dark');
  });

  it('saves changes about 800 ms after the last one, in one write', async () => {
    vi.useFakeTimers();
    const { server, client } = fakeAccounts();
    signIn(client);
    await vi.advanceTimersByTimeAsync(0);
    const before = server.upserts;
    Storage.saveProgress(progress(answered('q1', 1)));
    await vi.advanceTimersByTimeAsync(500);
    Storage.saveTheme('dark');
    await vi.advanceTimersByTimeAsync(700);
    expect(server.upserts).toBe(before);
    await vi.advanceTimersByTimeAsync(200);
    expect(server.upserts).toBe(before + 1);
    expect(server.rows.ann).toMatchObject({ progress: progress(answered('q1', 1)), theme: 'dark' });
  });

  it('does not write when nothing changed', async () => {
    const { server, client } = fakeAccounts();
    const { sync } = signIn(client);
    await sync.sync();
    const before = server.upserts;
    await sync.sync();
    expect(server.upserts).toBe(before);
  });

  it('keeps answers another device saved since this one last looked', async () => {
    const { server, client } = fakeAccounts();
    const { sync } = signIn(client);
    await sync.sync();
    server.rows.ann.progress = progress(answered('phone', 1));
    Storage.saveProgress(progress(answered('desk', 1)));
    await sync.sync();
    expect(Object.keys(server.rows.ann.progress!).sort()).toEqual(['or:desk', 'or:phone']);
  });

  it('retries when another device writes between the read and the update, keeping both answers', async () => {
    const { server, client } = fakeAccounts();
    const { sync } = signIn(client);
    await sync.sync();
    Storage.saveProgress(progress(answered('desk', 1)));
    server.onSelect = () => {
      server.onSelect = () => undefined;
      server.rows.ann = {
        ...server.rows.ann,
        progress: { ...server.rows.ann.progress, ...progress(answered('phone', 1)) },
        updated_at: '2026-12-23T16:00:00.000Z',
      };
    };
    expect(await sync.sync()).toBe(true);
    expect(Object.keys(server.rows.ann.progress!).sort()).toEqual(['or:desk', 'or:phone']);
    expect(Object.keys(Storage.getProgress()).sort()).toEqual(['or:desk', 'or:phone']);
  });

  it('keeps an answer given while a sync is on its way', async () => {
    const { server, client } = fakeAccounts({ ann: { progress: progress(answered('q1', 1)) } });
    server.onSelect = () => {
      server.onSelect = () => undefined;
      Storage.saveProgress({ ...Storage.getProgress(), ...progress(answered('q2', 1)) });
    };
    const { sync } = signIn(client);
    await sync.sync();
    await sync.sync();
    expect(Object.keys(Storage.getProgress()).sort()).toEqual(['or:q1', 'or:q2']);
    expect(Object.keys(server.rows.ann.progress!).sort()).toEqual(['or:q1', 'or:q2']);
  });

  it('keeps work local and reports trouble when the account cannot be reached, then recovers', async () => {
    const { server, client } = fakeAccounts();
    server.down = true;
    Storage.saveProgress(progress(answered('q1', 1)));
    const { sync, status } = signIn(client);
    expect(await sync.sync()).toBe(false);
    expect(status()).toBe('error');
    expect(Storage.getProgress()).toEqual(progress(answered('q1', 1)));
    server.down = false;
    expect(await sync.sync()).toBe(true);
    expect(server.rows.ann.progress).toEqual(progress(answered('q1', 1)));
  });

  it('carries bookmarks, sessions and reports through the account, and lets another device remove a bookmark', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveSavedQuestionIds(['q1', 'q2']);
    Storage.saveSessions([session('desk', T1, { missedQuestionIds: ['q1'] })]);
    Storage.saveQuestionReports([report('r')]);
    const { sync } = signIn(client);
    expect(await sync.sync()).toBe(true);

    const row = readStudyState(server.rows.ann);
    expect(row).toMatchObject({ savedQuestionIds: ['q1', 'q2'], questionReports: [report('r')] });
    server.rows.ann = {
      ...toRow({ ...row, savedQuestionIds: ['q2', 'q3'], questionReports: [report('r', T1, { resolved: true })], sessions: [session('phone', T2), ...row.sessions] }),
      updated_at: '2026-12-23T16:00:00.000Z',
    };
    const before = server.upserts;
    expect(await sync.sync()).toBe(true);
    expect(Storage.getSavedQuestionIds()).toEqual(['q2', 'q3']);
    expect(Storage.getSessions().map((s) => s.id)).toEqual(['phone', 'desk']);
    expect(Storage.getQuestionReports()[0].resolved).toBe(true);
    expect(server.upserts).toBe(before);
  });

  it('keeps bookmarks and sessions from both devices when their writes collide', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveSavedQuestionIds(['both', 'gone']);
    const { sync } = signIn(client);
    await sync.sync();
    Storage.saveSavedQuestionIds(['both', 'desk']);
    Storage.saveSessions([session('desk', T1)]);
    server.onSelect = () => {
      server.onSelect = () => undefined;
      server.rows.ann = {
        ...toRow({ ...readStudyState(server.rows.ann), savedQuestionIds: ['both', 'gone', 'phone'], sessions: [session('phone', T2)] }),
        updated_at: '2026-12-23T16:00:00.000Z',
      };
    };
    expect(await sync.sync()).toBe(true);
    expect(readStudyState(server.rows.ann).savedQuestionIds).toEqual(['both', 'phone', 'desk']);
    expect(server.rows.ann.sessions!.map((s) => s.id)).toEqual(['phone', 'desk']);
    expect(Storage.getStudyState()).toMatchObject({ savedQuestionIds: ['both', 'phone', 'desk'] });
  });

  it('puts bookmarks and reports back after an older version of the app writes the row without them', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveSavedQuestionIds(['q1']);
    Storage.saveQuestionReports([report('r')]);
    const { sync } = signIn(client);
    await sync.sync();
    server.rows.ann = { ...server.rows.ann, settings: { ...defaultSettings, displayName: 'Ann' }, updated_at: '2026-12-23T16:00:00.000Z' };
    expect(await sync.sync()).toBe(true);
    expect(Storage.getSettings().displayName).toBe('Ann');
    expect(Storage.getSavedQuestionIds()).toEqual(['q1']);
    expect(readStudyState(server.rows.ann)).toMatchObject({ savedQuestionIds: ['q1'], questionReports: [report('r')] });
  });

  it('gives the next person on a shared computer only the guest’s own bookmarks, sessions and reports', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveSavedQuestionIds(['anns']);
    Storage.saveSessions([session('anns', T1)]);
    Storage.saveQuestionReports([report('anns')]);
    const ann = signIn(client, 'ann');
    await ann.sync.sync();
    ann.sync.stop();
    markSignedOut();
    const later = new Date(Date.now() + 60_000).toISOString();
    Storage.saveSavedQuestionIds(['anns', 'guest']);
    Storage.saveSessions([session('guest', later), session('anns', T1)]);
    Storage.saveQuestionReports([report('guest', later), report('anns', T1, { resolved: true })]);

    await signIn(client, 'bob').sync.sync();
    for (const seen of [readStudyState(server.rows.bob), Storage.getStudyState()]) {
      expect(seen.savedQuestionIds).toEqual(['guest']);
      expect(seen.sessions.map((s) => s.id)).toEqual(['guest']);
      expect(seen.questionReports.map((r) => r.id)).toEqual(['guest']);
    }
    expect(readStudyState(server.rows.ann)).toMatchObject({ savedQuestionIds: ['anns'], questionReports: [report('anns')] });
  });

  it('reports Offline without sending anything', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const { server, client } = fakeAccounts();
    const { sync, status } = signIn(client);
    expect(await sync.sync()).toBe(false);
    expect(status()).toBe('offline');
    expect(server.upserts).toBe(0);
  });

  it('does not hand one person’s answers to the next person on the same computer', async () => {
    const { server, client } = fakeAccounts({ bob: { progress: progress(answered('bobs', 1)) } });
    Storage.saveProgress(progress(answered('anns', 3, T1)));
    Storage.saveSettings({ ...defaultSettings, displayName: 'Ann' });
    Storage.saveBinder(binder(entry('ors-92', 'Ann binder')));
    const ann = signIn(client, 'ann');
    await ann.sync.sync();
    ann.sync.stop();
    markSignedOut();
    const later = new Date(Date.now() + 60_000).toISOString();
    Storage.saveProgress({ ...Storage.getProgress(), ...progress(answered('guest', 1, later)) });

    await signIn(client, 'bob').sync.sync();
    expect(Object.keys(server.rows.bob.progress!).sort()).toEqual(['or:bobs', 'or:guest']);
    expect(server.rows.bob.binder).toEqual({});
    expect(server.rows.bob.settings!.displayName).toBe('Surveyor');
    expect(Object.keys(Storage.getProgress()).sort()).toEqual(['or:bobs', 'or:guest']);
    expect(Object.keys(server.rows.ann.progress!)).toEqual(['or:anns']);
    expect(readOwner()?.userId).toBe('bob');
  });

  it('does not carry the previous account’s cumulative attempts or unchanged binder fields to the next one', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveProgress(progress(answered('q1', 20, T1, { correct: 8 })));
    Storage.saveBinder(binder(entry('ors-209', 'Blue', 'Tab 2', 'Ann notes')));
    const ann = signIn(client, 'ann');
    await ann.sync.sync();
    ann.sync.stop();
    markSignedOut();
    const later = new Date(Date.now() + 60_000).toISOString();
    Storage.saveProgress(progress(answered('q1', 21, later, { correct: 9, lastQuality: 5 })));
    Storage.saveBinder(binder(entry('ors-209', 'Blue', 'Tab 9', 'Ann notes')));

    await signIn(client, 'bob').sync.sync();
    expect(server.rows.bob.progress!['or:q1'].attempts).toBe(1);
    expect(server.rows.bob.progress!['or:q1'].correct).toBe(1);
    expect(server.rows.bob.binder?.['ors-209']).toEqual(entry('ors-209', '', 'Tab 9', ''));
    expect(server.rows.ann.progress!['or:q1'].attempts).toBe(20);
    expect(Storage.getProgress()['or:q1'].attempts).toBe(1);
  });

  it('keeps the guest’s answer when the next person’s first save fails', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveProgress(progress(answered('q1', 20, T1)));
    const ann = signIn(client, 'ann');
    await ann.sync.sync();
    ann.sync.stop();
    markSignedOut();
    const later = new Date(Date.now() + 60_000).toISOString();
    Storage.saveProgress(progress(answered('q1', 21, later)));

    server.onSelect = () => { server.down = true; };
    const bob = signIn(client, 'bob');
    expect(await bob.sync.sync()).toBe(false);
    server.onSelect = () => undefined;
    server.down = false;
    expect(await bob.sync.sync()).toBe(true);
    expect(server.rows.bob.progress!['or:q1']?.attempts).toBe(1);
    expect(Storage.getProgress()['or:q1']?.attempts).toBe(1);
  });

  it('keeps accounts apart when the last session ended without a sign-out', async () => {
    const { server, client } = fakeAccounts();
    Storage.saveProgress(progress(answered('q1', 20, T1)));
    Storage.saveSettings({ ...defaultSettings, displayName: 'Ann' });
    Storage.saveBinder(binder(entry('ors-209', 'Blue', 'Tab 2', 'Ann notes')));
    const ann = signIn(client, 'ann');
    await ann.sync.sync();
    ann.sync.stop();
    const later = new Date(Date.now() + 60_000).toISOString();
    Storage.saveProgress(progress(answered('q1', 21, later)));

    await signIn(client, 'bob').sync.sync();
    expect(server.rows.bob.progress!['or:q1'].attempts).toBe(1);
    expect(server.rows.bob.binder).toEqual({});
    expect(server.rows.bob.settings!.displayName).toBe('Surveyor');
  });

  it('merges everything when the same person signs back in', async () => {
    const { server, client } = fakeAccounts();
    const first = signIn(client);
    Storage.saveProgress(progress(answered('q1', 1, T1)));
    await first.sync.sync();
    first.sync.stop();
    markSignedOut();
    Storage.saveProgress(progress(answered('q1', 2, T2)));
    await signIn(client).sync.sync();
    expect(server.rows.ann.progress!['or:q1'].attempts).toBe(2);
  });

  it('guestActivitySince keeps only what changed after sign-out', () => {
    const held = state({
      progress: progress(answered('old', 9, T1)), sessions: [session('old', T1)],
      binder: binder(entry('a', 'x')), settings: { ...defaultSettings, calculator: 'casio' }, theme: 'dark',
    });
    const owner = {
      userId: 'ann', at: T2, held,
      base: { binder: held.binder, settings: held.settings, theme: held.theme },
    };
    const local = state({
      progress: progress(answered('old', 9, T1), answered('new', 1, T3)), sessions: [session('old', T1), session('new', T3)],
      binder: binder(entry('a', 'x'), entry('b', 'y')), settings: { ...defaultSettings, calculator: 'casio', selectedExam: 'fs' }, theme: 'dark',
    });
    expect(guestActivitySince(local, owner)).toEqual(state({
      progress: progress(answered('new', 1, T3)), sessions: [session('new', T3)], binder: binder(entry('b', 'y')),
      settings: { ...defaultSettings, selectedExam: 'fs' },
    }));
  });

  it('guestActivitySince subtracts the previous account’s attempts and unchanged binder fields', () => {
    const held = state({
      progress: progress(answered('q1', 20, T1, { correct: 8 })),
      binder: binder(entry('ors-209', 'Blue', 'Tab 2', 'Ann notes')),
    });
    const owner = { userId: 'ann', at: T2, held, base: { binder: held.binder, settings: held.settings, theme: held.theme } };
    const local = state({
      progress: progress(answered('q1', 21, T3, { correct: 9, lastQuality: 5 })),
      binder: binder(entry('ors-209', 'Blue', 'Tab 9', 'Ann notes')),
    });
    const guest = guestActivitySince(local, owner);
    expect(guest.progress['or:q1'].attempts).toBe(1);
    expect(guest.progress['or:q1'].correct).toBe(1);
    expect(guest.binder['ors-209']).toEqual(entry('ors-209', '', 'Tab 9', ''));
  });
});

describe('Supabase settings and sign-in messages', () => {
  it('is null unless both values are usable', () => {
    expect(supabaseConfig({})).toBeNull();
    expect(supabaseConfig({ VITE_SUPABASE_URL: 'https://x.supabase.co' })).toBeNull();
    expect(supabaseConfig({ VITE_SUPABASE_URL: 'not a url', VITE_SUPABASE_PUBLISHABLE_KEY: 'k' })).toBeNull();
    expect(supabaseConfig({ VITE_SUPABASE_URL: 'https://x.supabase.co/', VITE_SUPABASE_ANON_KEY: 'old' })).toEqual({ url: 'https://x.supabase.co', key: 'old' });
    expect(supabaseConfig({ VITE_SUPABASE_URL: 'https://x.supabase.co', VITE_SUPABASE_PUBLISHABLE_KEY: 'new', VITE_SUPABASE_ANON_KEY: 'old' })?.key).toBe('new');
  });

  it('checks emails and explains failures in plain words', () => {
    expect(isEmail(' tony@example.com ')).toBe(true);
    expect(isEmail('tony@example')).toBe(false);
    expect(authMessage({ code: 'invalid_credentials', status: 400 })).toMatch(/do not match/);
    expect(authMessage({ message: 'Failed to fetch', status: 0 })).toMatch(/Could not reach/);
    expect(authMessage({ code: 'something_new', status: 422, message: 'raw text' })).not.toContain('raw text');
  });

  it('stays on the page when Google is turned off, and leaves when it is on', async () => {
    const signInWithOAuth = vi.fn(async () => ({ error: null }));
    const client = { auth: { signInWithOAuth } } as unknown as SupabaseClient;
    const config = { url: 'https://x.supabase.co', key: 'k' };
    const settings = (google: boolean) => vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ external: { google } })));
    settings(false);
    expect(await continueWithGoogle(client, config)).toMatch(/Google sign-in is not turned on/);
    expect(signInWithOAuth).not.toHaveBeenCalled();
    settings(true);
    expect(await continueWithGoogle(client, config)).toBeNull();
    expect(signInWithOAuth).toHaveBeenCalledWith({ provider: 'google', options: { redirectTo: window.location.origin } });
  });

  it('reads an expired link once and tidies the address', () => {
    window.history.replaceState(null, '', '/#error=access_denied&error_code=otp_expired&error_description=x');
    expect(takeRedirectError()).toMatch(/expired/);
    expect(window.location.hash).toBe('');
    expect(takeRedirectError()).toBeNull();
  });
});

describe('Guest Mode without Supabase settings', () => {
  const openDialog = () => {
    const button = within(screen.getByRole('complementary', { name: 'Navigation' })).getByRole('button', { name: 'Sign in to sync' });
    button.focus();
    fireEvent.click(button);
    return { button, dialog: screen.getByRole('dialog', { name: 'Sign in to sync' }) };
  };

  it('starts at once with no login wall and no errors', () => {
    const error = vi.spyOn(console, 'error');
    expect(supabase).toBeNull();
    render(createElement(App));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Welcome back');
    expect(screen.getByText('Guest · local only')).toBeTruthy();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(error).not.toHaveBeenCalled();
  });

  it('explains the missing setup and offers a backup instead of a form', () => {
    render(createElement(App));
    const { button, dialog } = openDialog();
    expect(dialog.textContent).toContain('Cloud sync isn’t configured on this preview yet');
    expect(within(dialog).getByRole('button', { name: 'Export progress (.json)' })).toBeTruthy();
    expect(within(dialog).queryByLabelText('Email')).toBeNull();
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it('imports a backup from Settings and shows it straight away', async () => {
    Storage.saveProgress(progress(answered('q1', 5, T3)));
    render(createElement(App));
    fireEvent.click(screen.getAllByRole('button', { name: 'Settings' })[0]);
    const contents = createBackup(state({
      progress: progress(answered('q1', 1, T1), answered('q2', 1, T1)), settings: { ...defaultSettings, displayName: 'Tony' },
    }));
    const choose = (text: string) => fireEvent.change(screen.getByLabelText('Backup file'), { target: { files: [new File([text], 'b.json')] } });
    choose(contents);
    await screen.findByText(/1 of 2 answered questions in the backup was new/);
    expect(Storage.getProgress()['or:q1'].attempts).toBe(5);
    expect(screen.getByLabelText<HTMLInputElement>('Display name').value).toBe('Tony');
    choose('nope');
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('not readable JSON'));
  });
});
