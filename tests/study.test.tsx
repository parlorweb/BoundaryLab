// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { QUESTIONS } from '../src/data/catalog';
import { formatDuration, percent } from '../src/lib/format';
import { Storage } from '../src/lib/storage';
import { recordSession, reportSummary, savedQuestions, toggleSaved, trackOf } from '../src/lib/study';
import type { ExamId, Question, SessionRecord } from '../src/types';

const only = (examId: ExamId) => QUESTIONS.filter((q) => q.examIds.join() === examId);
const [FS1, FS2, FS3] = only('fs');
const [OR1, OR2] = only('or');

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const nav = (name: string) => fireEvent.click(screen.getAllByRole('button', { name })[0]);
const region = (name: string) => within(screen.getByRole('region', { name }));
const section = (heading: string) => within(screen.getByRole('heading', { name: heading }).closest('section')!);

function currentQuestion(): Question {
  const prompt = document.querySelector('.prompt')?.textContent;
  const found = QUESTIONS.find((q) => q.prompt === prompt);
  if (!found) throw new Error(`No question on screen (prompt: ${prompt})`);
  return found;
}

function answer(correctly: boolean): Question {
  const q = currentQuestion();
  if (q.type === 'fill') {
    fireEvent.change(screen.getByLabelText('Answer'), { target: { value: correctly ? q.choices[0].text : 'wrong' } });
  } else {
    const picks = correctly ? q.choices.filter((c) => c.isCorrect) : [q.choices.find((c) => !c.isCorrect)!];
    const rows = document.querySelectorAll<HTMLButtonElement>('.choice-row .choice');
    for (const pick of picks) fireEvent.click(rows[q.choices.indexOf(pick)]);
  }
  click('Submit Answer');
  return q;
}

/** Works through the set, missing the questions at these positions, and stops on the summary. */
function finishSet(missAt: number[] = []): Question[] {
  const seen: Question[] = [];
  for (;;) {
    seen.push(answer(!missAt.includes(seen.length)));
    if (screen.queryByRole('button', { name: 'Finish' })) break;
    click('Next Question');
  }
  click('Finish');
  return seen;
}

function openApp(selectedExam: ExamId | 'all' = 'fs') {
  Storage.saveSettings({ ...Storage.getSettings(), selectedExam });
  render(<App />);
}

const past = (id: string, extra: Partial<SessionRecord> = {}): SessionRecord =>
  ({ id, examId: 'fs', mode: 'mcq', startedAt: '2026-12-01T10:00:00.000Z', total: 5, correct: 3, ...extra });

beforeEach(() => {
  localStorage.clear();
  // Keeps shuffled sets in bank order so each test sees known questions.
  vi.spyOn(Math, 'random').mockReturnValue(0.999999);
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => undefined, removeEventListener: () => undefined }));
  vi.stubGlobal('scrollTo', () => undefined);
  Element.prototype.scrollIntoView = () => undefined;
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('saved questions', () => {
  it('saves and unsaves from a question, and says which it is', () => {
    openApp();
    click('Quick Practice');
    const q = currentQuestion();
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(button);
    expect(Storage.getSavedQuestionIds()).toEqual([q.id]);
    expect(screen.getByRole('button', { name: 'Saved', pressed: true })).toBe(button);
    fireEvent.click(button);
    expect(Storage.getSavedQuestionIds()).toEqual([]);
    expect(button.textContent).toContain('Save');
  });

  it('lists them in Quiz Center with track, topic and authority, and removes one', () => {
    toggleSaved(OR1.id);
    toggleSaved(FS1.id);
    toggleSaved('retired-question');
    openApp('or');
    nav('Quiz Center');
    const list = region('Saved questions');
    const rows = list.getAllByRole('listitem').map((li) => li.textContent);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain(FS1.prompt);
    expect(rows[0]).toContain('FS');
    expect(rows[1]).toContain('Oregon PLS');
    if (OR1.citation) expect(rows[1]).toContain(OR1.citation);
    fireEvent.click(list.getAllByRole('button', { name: /^Remove from saved/ })[0]);
    expect(list.getAllByRole('listitem')).toHaveLength(1);
    expect(document.activeElement).toBe(screen.getByRole('region', { name: 'Saved questions' }));
    fireEvent.click(list.getByRole('button', { name: /^Remove from saved/ }));
    expect(list.getByText(/Nothing saved yet/)).toBeTruthy();
    expect(list.queryByRole('button', { name: /Drill/ })).toBeNull();
  });

  it('drills exactly the saved set from every track, and files each answer under its own exam', () => {
    toggleSaved(OR1.id);
    toggleSaved(FS1.id);
    openApp('or');
    nav('Quiz Center');
    click('Drill Saved Questions (2)');
    const seen = finishSet();
    expect(seen.map((q) => q.id).sort()).toEqual([FS1.id, OR1.id].sort());
    expect(Object.keys(Storage.getProgress()).sort()).toEqual([`fs:${FS1.id}`, `or:${OR1.id}`].sort());
    expect(Storage.getSessions()[0]).toMatchObject({ mode: 'saved', examId: 'all', total: 2, correct: 2 });
    expect(Storage.getSettings().selectedExam).toBe('or');
  });

  it('offers the drill on the dashboard only when something is saved', () => {
    openApp();
    expect(screen.queryByRole('button', { name: /Drill saved questions/ })).toBeNull();
    cleanup();
    toggleSaved(FS2.id);
    openApp();
    click('Drill saved questions (1)');
    expect(currentQuestion().id).toBe(FS2.id);
    expect(screen.getByText('1 / 1')).toBeTruthy();
  });

  it('puts the newest first', () => {
    [FS1, FS2, FS3].forEach((q) => toggleSaved(q.id));
    expect(savedQuestions().map((q) => q.id)).toEqual([FS3.id, FS2.id, FS1.id]);
  });
});

describe('session history', () => {
  it('starts empty', () => {
    openApp();
    expect(section('Session history').getByText(/No finished sessions yet/)).toBeTruthy();
  });

  it('records a finished set once and shows it on the dashboard', () => {
    openApp();
    click('Quick Practice');
    const seen = finishSet([1, 3]);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Session complete');
    expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }));

    const [record, ...rest] = Storage.getSessions();
    expect(rest).toEqual([]);
    expect(record).toMatchObject({ examId: 'fs', mode: 'mcq', total: 5, correct: 3, missedQuestionIds: [seen[1].id, seen[3].id] });
    expect(record.durationSeconds).toBeGreaterThanOrEqual(0);
    expect(Date.parse(record.endedAt!)).toBeGreaterThanOrEqual(Date.parse(record.startedAt));

    click('Back to dashboard');
    const history = section('Session history');
    expect(history.getByText('Multiple Choice')).toBeTruthy();
    expect(history.getByRole('listitem').textContent).toMatch(/FS.*3\/5 60%.*0:0\d/);
  });

  it('keeps the topic of a topic set', () => {
    openApp();
    nav('Exam Tracks');
    click(/^COGO, Traverse & Curves/);
    finishSet();
    expect(Storage.getSessions()[0].topicId).toBe('fs-cogo');
    click('Back to dashboard');
    expect(section('Session history').getByText('COGO, Traverse & Curves')).toBeTruthy();
  });

  it('counts a set as finished once its last answer is in, even when the user exits from the review', () => {
    toggleSaved(FS1.id);
    openApp();
    click('Drill saved questions (1)');
    answer(true);
    click('Exit');
    expect(Storage.getSessions()).toHaveLength(1);
  });

  it('does not record a set left part way', () => {
    openApp();
    click('Quick Practice');
    answer(true);
    click('Exit');
    expect(Storage.getSessions()).toEqual([]);
  });

  it('drills only what was missed, from the summary and from the dashboard', () => {
    openApp();
    click('Quick Practice');
    const missed = finishSet([0, 2]).filter((_, i) => i === 0 || i === 2).map((q) => q.id);
    click('Drill missed (2)');
    expect(screen.getByText('1 / 2')).toBeTruthy();
    expect(finishSet().map((q) => q.id).sort()).toEqual([...missed].sort());
    expect(Storage.getSessions()[0]).toMatchObject({ mode: 'missed', total: 2, correct: 2, missedQuestionIds: [] });
    expect(screen.queryByRole('button', { name: /Drill missed/ })).toBeNull();

    click('Back to dashboard');
    const history = section('Session history');
    expect(history.getAllByRole('listitem')).toHaveLength(2);
    fireEvent.click(history.getByRole('button', { name: /^Drill missed \(2\)/ }));
    expect(missed).toContain(currentQuestion().id);
  });

  it('returns to the track of an older session, and skips questions since dropped', () => {
    Storage.saveSessions([
      past('or', { examId: 'or', missedQuestionIds: [OR2.id, 'retired-question'] }),
      past('gone', { missedQuestionIds: ['retired-question'] }),
      past('before-this-feature'),
    ]);
    openApp('fs');
    click(/^Drill missed \(1\)/);
    expect(currentQuestion().id).toBe(OR2.id);
    answer(true);
    expect(Object.keys(Storage.getProgress())).toEqual([`or:${OR2.id}`]);
    expect(Storage.getSettings().selectedExam).toBe('or');
  });

  it('shows five and opens the rest on request', () => {
    Storage.saveSessions([1, 2, 3, 4, 5, 6, 7].map((n) => past(`s${n}`)));
    openApp();
    const history = section('Session history');
    expect(history.getAllByRole('listitem')).toHaveLength(5);
    fireEvent.click(history.getByRole('button', { name: 'Show all 7' }));
    expect(history.getAllByRole('listitem')).toHaveLength(7);
  });

  it('records a timed set when the clock runs out, with blanks counted as missed', () => {
    vi.useFakeTimers();
    openApp('or');
    nav('Quiz Center');
    click('Start timed: Timed Authority Lookup');
    const total = Number(document.querySelector('.quiz-count')!.textContent!.match(/\/ (\d+)/)![1]);
    fireEvent.click(document.querySelector('.choice-row .choice')!);
    click('Submit Answer');
    const correct = document.querySelector('.verdict.right') ? 1 : 0;
    act(() => { vi.advanceTimersByTime(8 * 60_000 + 5_000); });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Time is up');
    expect(screen.getAllByText('Not answered')).toHaveLength(total - 1);
    const [record, ...rest] = Storage.getSessions();
    expect(rest).toEqual([]);
    expect(record).toMatchObject({ mode: 'lookup', total, correct });
    expect(record.missedQuestionIds).toHaveLength(total - correct);
  });

  it('records nothing when the clock runs out on an untouched set', () => {
    vi.useFakeTimers();
    openApp('or');
    nav('Quiz Center');
    click('Start timed: Timed Authority Lookup');
    act(() => { vi.advanceTimersByTime(8 * 60_000 + 5_000); });
    expect(screen.getByText(/not added to your history/)).toBeTruthy();
    expect(Storage.getSessions()).toEqual([]);
  });

  it('keeps the newest first and names the track the questions share', () => {
    const at = (iso: string) => ({ startedAt: new Date(iso), endedAt: new Date(Date.parse(iso) + 192_000) });
    const base = { questions: [FS1, FS2], results: { [FS1.id]: true, [FS2.id]: false }, examId: 'or' as const, mode: 'saved' as const };
    recordSession({ ...base, ...at('2026-12-02T10:00:00Z') });
    const older = recordSession({ ...base, ...at('2026-12-01T10:00:00Z') })!;
    expect(older).toMatchObject({ examId: 'fs', durationSeconds: 192, missedQuestionIds: [FS2.id] });
    expect(Storage.getSessions()[1].id).toBe(older.id);
    expect(trackOf([FS1, OR1], 'or')).toBe('all');
  });
});

describe('flagging a question', () => {
  function flag(reason: string, note = '') {
    const dialog = within(screen.getByRole('dialog', { name: 'Flag an issue' }));
    fireEvent.change(dialog.getByLabelText('What is wrong?'), { target: { value: reason } });
    fireEvent.change(dialog.getByLabelText('Note (optional)'), { target: { value: note } });
    fireEvent.click(dialog.getByRole('button', { name: 'Flag issue' }));
  }

  it('asks for a reason, then saves the flag and shows it on the question', () => {
    openApp();
    click('Quick Practice');
    const q = currentQuestion();
    click('Flag issue');
    const dialog = within(screen.getByRole('dialog', { name: 'Flag an issue' }));
    expect(within(dialog.getByLabelText('What is wrong?')).getAllByRole('option').map((o) => o.textContent)).toEqual([
      'Choose an issue', 'Typo or wording', 'Outdated statute or rule', 'Answer or math looks wrong', 'Diagram issue', 'Other',
    ]);
    fireEvent.click(dialog.getByRole('button', { name: 'Flag issue' }));
    expect(dialog.getByText('Choose what is wrong.')).toBeTruthy();
    expect(Storage.getQuestionReports()).toEqual([]);

    flag('outdated', '  ORS 209 changed  ');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(Storage.getQuestionReports()).toMatchObject([{ questionId: q.id, reason: 'outdated', note: 'ORS 209 changed' }]);
    click('Issue flagged');
    expect(screen.getByRole('dialog').textContent).toContain('Already flagged: Outdated statute or rule');
  });

  it('is separate from the pacing flag', () => {
    openApp();
    click('Quick Practice');
    click('Flag');
    expect(Storage.getQuestionReports()).toEqual([]);
    expect(screen.getByRole('button', { name: 'Flag issue' })).toBeTruthy();
  });

  it('saves and flags from the summary', () => {
    openApp();
    click('Quick Practice');
    const seen = finishSet([0]);
    click('Save: question 2');
    expect(Storage.getSavedQuestionIds()).toEqual([seen[1].id]);
    expect(screen.getByRole('button', { name: 'Saved: question 2', pressed: true })).toBeTruthy();
    click('Flag issue: question 1');
    flag('answer');
    expect(Storage.getQuestionReports()[0]).toMatchObject({ questionId: seen[0].id, reason: 'answer', note: '' });
    expect(screen.getByRole('button', { name: 'Issue flagged: question 1' })).toBeTruthy();
  });

  const reported = () => Storage.saveQuestionReports([
    { id: 'r2', questionId: OR1.id, reason: 'outdated', note: 'Check 2025 edition', createdAt: '2026-12-02T18:00:00.000Z' },
    { id: 'r1', questionId: 'retired-question', reason: 'diagram', note: '', createdAt: '2026-12-01T18:00:00.000Z' },
  ]);

  it('lists open flags in Settings, copies them as text, and resolves them', async () => {
    const writeText = vi.fn(async (_text: string) => undefined);
    vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { clipboard: { writeText } }));
    reported();
    openApp();
    nav('Settings');
    const panel = region('Flagged questions');
    expect(panel.getByText('Check 2025 edition')).toBeTruthy();
    click('Copy report');
    await waitFor(() => expect(panel.getByRole('status').textContent).toContain('Copied 2 flags'));
    expect(writeText).toHaveBeenCalledWith(reportSummary(Storage.getQuestionReports()));

    fireEvent.click(panel.getByRole('button', { name: /^Resolve: Outdated/ }));
    expect(Storage.getQuestionReports()[0]).toMatchObject({ id: 'r2', resolved: true });
    expect(panel.getAllByRole('button', { name: /^Resolve/ })).toHaveLength(1);
    fireEvent.click(panel.getByRole('button', { name: /^Resolve/ }));
    expect(panel.getByText(/No open flags/)).toBeTruthy();
    expect(Storage.getQuestionReports()).toHaveLength(2);
  });

  it('says so when the browser refuses to copy', async () => {
    vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { clipboard: undefined }));
    reported();
    openApp();
    nav('Settings');
    click('Copy report');
    await screen.findByText(/blocked copying/);
  });

  it('writes a report someone else can act on', () => {
    reported();
    const text = reportSummary(Storage.getQuestionReports());
    expect(text).toContain('BoundaryLab flagged questions (2)');
    expect(text).toContain(`1. ${OR1.id}: Outdated statute or rule\nNote: Check 2025 edition\nFlagged: 2026-12-02`);
    expect(text).toContain(`Question: ${OR1.prompt}`);
    expect(text).toContain('2. retired-question: Diagram issue\nFlagged: 2026-12-01\nQuestion: No longer in the question bank.');
  });
});

describe('formatting', () => {
  it('writes durations and percentages', () => {
    expect([0, 65, 3725].map(formatDuration)).toEqual(['0:00', '1:05', '1:02:05']);
    expect([percent(2, 3), percent(0, 5), percent(0, 0)]).toEqual(['67%', '0%', '—']);
  });
});
