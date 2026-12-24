import type { DrillMode, ExamId, Question, QuestionProgress } from '../types';
import { QUESTIONS, questionsForExam } from '../data/catalog';
import { resolveAuthority } from './lookup';
import { isDue, qualityFromAnswer, scheduleSm2 } from './srs';
import { Storage } from './storage';

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Present answer choices in a session-specific order. Letter badges follow the
 * displayed order; ids stay with the choice text so grading, strike-out, and
 * review still key off the same answers. Fill-in items keep their accepted texts.
 */
export function shuffleChoices(question: Question): Question {
  if (question.type === 'fill' || question.choices.length < 2) return question;
  return {
    ...question,
    choices: shuffle(question.choices).map((choice, i) => ({
      ...choice,
      choiceKey: String.fromCharCode(65 + i),
    })),
  };
}

export function selectQuestions(opts: {
  examId: ExamId | 'all';
  mode: DrillMode;
  count: number;
  topicId?: string;
  /** Exactly these questions, whatever track they belong to. */
  questionIds?: string[];
}): Question[] {
  const { questionIds } = opts;
  let pool = questionIds ? QUESTIONS.filter((q) => questionIds.includes(q.id)) : questionsForExam(opts.examId);
  if (opts.topicId) pool = pool.filter((q) => q.topicId === opts.topicId);
  const progress = Storage.getProgress();

  if (opts.mode === 'clinic') {
    const missed = pool.filter((q) => Object.values(progress).some((p) => p.questionId === q.id && p.missed));
    pool = missed.length ? missed : pool;
  } else if (opts.mode === 'review') {
    const due = pool.filter((q) =>
      Object.values(progress).some((p) => p.questionId === q.id && isDue(p.dueAt)),
    );
    pool = due.length ? due : pool;
  } else if (opts.mode === 'lookup') {
    pool = pool.filter((q) => resolveAuthority(q) !== undefined);
  } else if (opts.mode === 'trap') {
    pool = pool.filter((q) => q.trapNote || q.walkthrough.trap);
  } else if (opts.mode === 'calc') {
    pool = pool.filter((q) => q.calcProblem || q.numericAnswer !== undefined);
  } else if (opts.mode === 'interleaved') {
    pool = shuffle(pool);
  }

  return shuffle(pool).slice(0, Math.min(opts.count, pool.length)).map(shuffleChoices);
}

export function gradeQuestion(question: Question, selectedIds: string[], fillText?: string): boolean {
  if (question.type === 'fill') {
    const expected = question.choices.filter((c) => c.isCorrect).map((c) => c.text.trim().toLowerCase());
    return expected.includes((fillText ?? selectedIds[0] ?? '').trim().toLowerCase());
  }
  const correct = question.choices.filter((c) => c.isCorrect).map((c) => c.id).sort();
  const chosen = [...selectedIds].sort();
  return correct.length === chosen.length && correct.every((id, i) => id === chosen[i]);
}

export function recordAnswer(opts: {
  question: Question;
  examId: ExamId;
  isCorrect: boolean;
  confidence: number;
}): QuestionProgress {
  const all = Storage.getProgress();
  const key = Storage.progressKey(opts.examId, opts.question.id);
  const prev = all[key];
  const quality = qualityFromAnswer(opts.isCorrect, opts.confidence);
  const scheduled = scheduleSm2(
    prev
      ? { ease: prev.ease, intervalDays: prev.intervalDays, repetitions: prev.repetitions, dueAt: prev.dueAt }
      : null,
    quality,
  );
  const next: QuestionProgress = {
    questionId: opts.question.id,
    examId: opts.examId,
    attempts: (prev?.attempts ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (opts.isCorrect ? 1 : 0),
    confidence: opts.confidence,
    ease: scheduled.ease,
    intervalDays: scheduled.intervalDays,
    repetitions: scheduled.repetitions,
    dueAt: scheduled.dueAt,
    lastQuality: quality,
    lastSeenAt: new Date().toISOString(),
    missed: !opts.isCorrect || (prev?.missed === true && (prev.correct + (opts.isCorrect ? 1 : 0)) < prev.attempts),
  };
  if (opts.isCorrect && prev?.missed) {
    next.missed = next.correct < next.attempts && next.repetitions < 2;
  }
  if (!opts.isCorrect) next.missed = true;
  all[key] = next;
  Storage.saveProgress(all);

  const syllabus = Storage.getSyllabus();
  const itemId = opts.question.syllabusItem || opts.question.topicId;
  const current = syllabus[itemId] ?? { itemId, attempts: 0, correct: 0, confidenceSum: 0 };
  current.attempts += 1;
  if (opts.isCorrect) current.correct += 1;
  current.confidenceSum += opts.confidence;
  syllabus[itemId] = current;
  Storage.saveSyllabus(syllabus);
  return next;
}

const inBank = new Set(QUESTIONS.map((q) => q.id));

/** Saved progress for a track. Skips questions since dropped from the bank: they can never be asked again. */
export function trackProgress(examId: ExamId | 'all'): QuestionProgress[] {
  return Object.values(Storage.getProgress())
    .filter((p) => inBank.has(p.questionId) && (examId === 'all' || p.examId === examId));
}

export function dueCount(examId: ExamId | 'all'): number {
  return trackProgress(examId).filter((p) => isDue(p.dueAt)).length;
}

export function missedCount(examId: ExamId | 'all'): number {
  return trackProgress(examId).filter((p) => p.missed).length;
}
