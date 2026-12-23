// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { QUESTIONS } from '../src/data/catalog';
import { EXAM_PACKS, TOPICS } from '../src/data/packs';
import { resolveAuthority } from '../src/lib/lookup';
import { Storage } from '../src/lib/storage';
import type { ExamId, Question } from '../src/types';

const PILL: Record<ExamId, string> = { fs: 'FS', ps: 'PS', or: 'Oregon' };

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const nav = (name: string) => fireEvent.click(screen.getAllByRole('button', { name })[0]);
const ratings = () => screen.getByRole('group', { name: /^Confidence/ });
const confidence = () => within(ratings()).getByRole('button', { pressed: true }).textContent;
const setConfidence = (value: number) => fireEvent.click(within(ratings()).getByRole('button', { name: String(value) }));
const progressOf = (q: Question, examId: ExamId) => Storage.getProgress()[Storage.progressKey(examId, q.id)];

function currentQuestion(): Question {
  const prompt = document.querySelector('.prompt')?.textContent;
  const found = QUESTIONS.find((q) => q.prompt === prompt);
  if (!found) throw new Error(`No question on screen (prompt: ${prompt})`);
  return found;
}

function answer(q: Question, correctly: boolean) {
  if (q.type === 'fill') {
    fireEvent.change(screen.getByLabelText('Answer'), { target: { value: correctly ? q.choices[0].text : 'wrong' } });
  } else {
    const picks = correctly ? q.choices.filter((c) => c.isCorrect) : [q.choices.find((c) => !c.isCorrect)!];
    const rows = document.querySelectorAll<HTMLButtonElement>('.choice-row .choice');
    for (const pick of picks) fireEvent.click(rows[q.choices.indexOf(pick)]);
  }
  click('Submit Answer');
}

function openApp(selectedExam: ExamId | 'all' = 'or') {
  Storage.saveSettings({ ...Storage.getSettings(), selectedExam });
  render(<App />);
}

function startMode(title: string) {
  nav('Quiz Center');
  const card = screen.getByRole('heading', { name: title }).closest<HTMLElement>('.mode-row')!;
  fireEvent.click(within(card).getByRole('button'));
}

beforeEach(() => {
  localStorage.clear();
  // Keeps shuffled sets in bank order so each test sees known questions.
  vi.spyOn(Math, 'random').mockReturnValue(0.999999);
  // jsdom has no layout, so it leaves these out.
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => undefined, removeEventListener: () => undefined }));
  vi.stubGlobal('scrollTo', () => undefined);
  Element.prototype.scrollIntoView = () => undefined;
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('starting a session from Exam Tracks', () => {
  const other = (id: ExamId): ExamId => (id === 'or' ? 'fs' : 'or');

  function expectSessionOn(examId: ExamId) {
    expect(currentQuestion().examIds).toContain(examId);
    expect(screen.getByRole('button', { name: PILL[examId], pressed: true })).toBeTruthy();
    expect(Storage.getSettings().selectedExam).toBe(examId);
    const q = currentQuestion();
    answer(q, true);
    expect(Object.keys(Storage.getProgress())).toEqual([`${examId}:${q.id}`]);
  }

  it.each(EXAM_PACKS)('Practice $name uses the clicked track, not the selected one', (pack) => {
    openApp(other(pack.id));
    nav('Exam Tracks');
    click(`Practice ${pack.name}`);
    expect(screen.getByText('1 / 10')).toBeTruthy();
    expectSessionOn(pack.id);
  });

  it.each(EXAM_PACKS)('Timed mock for $name uses the clicked track, not the selected one', (pack) => {
    openApp(other(pack.id));
    nav('Exam Tracks');
    fireEvent.click(screen.getAllByRole('button', { name: 'Timed mock' })[EXAM_PACKS.indexOf(pack)]);
    expectSessionOn(pack.id);
  });

  it.each(TOPICS)('topic "$name" opens its own questions from another track', (topic) => {
    openApp(other(topic.examId));
    nav('Exam Tracks');
    fireEvent.click(screen.getByText(topic.name).closest('button')!);
    expect(screen.queryByText('No questions in this set')).toBeNull();
    expect(currentQuestion().topicId).toBe(topic.id);
    expectSessionOn(topic.examId);
  });

  it('still uses the selected track for sessions started elsewhere', () => {
    openApp('ps');
    click('Quick Practice');
    expectSessionOn('ps');
  });
});

describe('confidence rating', () => {
  it('records the rating set for this answer and resets it for the next question', () => {
    openApp('fs');
    click('Quick Practice');
    const first = currentQuestion();
    expect(confidence()).toBe('3');
    setConfidence(5);
    answer(first, true);
    expect(progressOf(first, 'fs')).toMatchObject({ attempts: 1, confidence: 5, lastQuality: 5, ease: 2.6 });
    expect(screen.getByText(/Confidence recorded/).textContent).toContain('5 / 5');
    expect(screen.queryByRole('group', { name: /^Confidence/ })).toBeNull();

    click('Next Question');
    const second = currentQuestion();
    expect(second.id).not.toBe(first.id);
    expect(confidence()).toBe('3');
    answer(second, true);
    expect(progressOf(second, 'fs')).toMatchObject({ attempts: 1, confidence: 3, lastQuality: 4 });
    expect(progressOf(first, 'fs')).toMatchObject({ attempts: 1, confidence: 5 });
  });

  it('feeds the rating into the schedule for low-confidence and overconfident answers', () => {
    openApp('fs');
    click('Quick Practice');
    const guessed = currentQuestion();
    setConfidence(1);
    answer(guessed, true);
    expect(progressOf(guessed, 'fs')).toMatchObject({ confidence: 1, lastQuality: 3, missed: false });

    click('Next Question');
    const overconfident = currentQuestion();
    setConfidence(5);
    answer(overconfident, false);
    expect(progressOf(overconfident, 'fs')).toMatchObject({ confidence: 5, lastQuality: 1, missed: true });
  });

  it('keeps the recorded answer when the user exits from the walkthrough', () => {
    openApp('fs');
    click('Quick Practice');
    const q = currentQuestion();
    setConfidence(4);
    answer(q, true);
    click('Exit');
    expect(progressOf(q, 'fs')).toMatchObject({ attempts: 1, confidence: 4 });
  });
});

describe('Timed Authority Lookup', () => {
  const option = (label: string) => screen.getByRole('button', { name: new RegExp(`^[A-Z] ${label}`) });

  /** Answers earlier questions until one that expects ORS 92 is on screen. */
  function openOrs92Question(): Question {
    openApp('or');
    startMode('Timed Authority Lookup');
    while (resolveAuthority(currentQuestion())?.id !== 'ors-92') {
      fireEvent.click(option('OAR 820'));
      click('Submit Answer');
      click('Next Question');
    }
    return currentQuestion();
  }

  it('marks a different ORS chapter wrong, records a miss, and shows the expected authority', () => {
    const q = openOrs92Question();
    fireEvent.click(option('ORS 368'));
    click('Submit Answer');
    expect(screen.getByText('Not quite.')).toBeTruthy();
    expect(screen.queryByText('Correct.')).toBeNull();
    expect(option('ORS 368').className).toContain('wrong');
    expect(option('ORS 92').className).toContain('correct');
    expect(progressOf(q, 'or')).toMatchObject({ correct: 0, missed: true });
  });

  it('accepts the expected authority and ignores picks made after submitting', () => {
    const q = openOrs92Question();
    fireEvent.click(option('ORS 92'));
    click('Submit Answer');
    fireEvent.click(option('ORS 368'));
    expect(option('ORS 368').className).not.toContain('selected');
    expect(screen.getByText('Correct.')).toBeTruthy();
    expect(progressOf(q, 'or')).toMatchObject({ correct: 1, missed: false });
  });
});

describe('Calculator Lab', () => {
  const display = () => screen.getByTestId('calc-display').textContent;
  const keys = (...names: string[]) => names.forEach((name) => fireEvent.click(screen.getByRole('button', { name })));
  const coach = () => [...document.querySelectorAll('.keystrokes li')].map((el) => el.textContent).join(' ');

  it('keeps the pending addition when a square root is chained: 2 + 9 √ + 4', () => {
    openApp();
    nav('Calculator Lab');
    keys('Algebraic', '2', '+', '9', '√x', '+');
    expect(display()).toBe('5');
    keys('4', 'ENTER');
    expect(display()).toBe('9');
  });

  it('coaches each drill with that drill’s inputs', () => {
    openApp();
    nav('Calculator Lab');
    click('Next drill');
    expect(screen.getByText(/S 40°00' W, 250.00 ft/)).toBeTruthy();
    expect(coach()).toContain('220');
    for (let i = 0; i < 3; i += 1) click('Next drill');
    expect(screen.getByText(/measured N-S total 40.20 ch/)).toBeTruthy();
    expect(coach()).toContain('40.2 ×');
    expect(coach()).not.toContain('40.12');
  });
});

describe('quiz Hint button', () => {
  it('still toggles the question-specific hint', () => {
    openApp('fs');
    click('Quick Practice');
    click('Hint');
    expect(screen.getByTestId('hint-panel').textContent).toContain(currentQuestion().hint);
    click('Hide Hint');
    expect(screen.queryByTestId('hint-panel')).toBeNull();
  });
});
