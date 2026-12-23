import type {
  AnswerRecord,
  DrillMode,
  ExamFilter,
  MissedItem,
  Question,
  QuestionMastery,
  SyllabusMastery,
} from '../types';
import { QUESTIONS, TOPICS } from '../data/catalog';
import { qualityFromResult, sm2Update } from './srs';
import { Storage } from './storage';

export function questionsForExam(examId: ExamFilter, maxDifficulty = 5): Question[] {
  return QUESTIONS.filter((q) => {
    if (q.difficulty > maxDifficulty) return false;
    if (examId === 'all') return true;
    return q.examIds.includes(examId);
  });
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildQueue(opts: {
  userId: string;
  examId: ExamFilter;
  mode: DrillMode;
  topicId?: string;
  count: number;
  maxDifficulty?: number;
}): Question[] {
  const pool = questionsForExam(opts.examId, opts.maxDifficulty ?? 5);
  const mastery = Storage.getMastery(opts.userId);
  const missed = Storage.getMissed(opts.userId).filter((m) => !m.cleared);
  const now = Date.now();
  let selected = pool;

  if (opts.topicId) selected = pool.filter((q) => q.topicId === opts.topicId);

  if (opts.mode === 'clinic') {
    const missIds = new Set(missed.map((m) => m.questionId));
    const weakTopics = weakTopicIds(opts.userId, opts.examId);
    selected = pool.filter((q) => missIds.has(q.id) || weakTopics.has(q.topicId));
    if (selected.length === 0) selected = pool;
  } else if (opts.mode === 'review') {
    const due = new Set(mastery.filter((m) => m.dueAt <= now).map((m) => m.questionId));
    selected = pool.filter((q) => due.has(q.id));
    if (selected.length === 0) {
      const unseen = pool.filter((q) => !mastery.some((m) => m.questionId === q.id));
      selected = unseen.length ? unseen : pool;
    }
  } else if (opts.mode === 'lookup') {
    selected = pool.filter((q) => q.lookupAuthority);
    if (selected.length === 0) selected = pool.filter((q) => q.examIds.includes('or') && q.citation);
  } else if (opts.mode === 'trap') {
    selected = pool.filter((q) => q.trap || q.walkthrough?.trap);
    if (selected.length === 0) selected = pool;
  } else if (opts.mode === 'calc') {
    selected = pool.filter((q) => q.calcKind || q.mathCheck || ['t1', 't2', 't9', 't10'].includes(q.topicId));
    if (selected.length === 0) selected = pool;
  } else if (opts.mode === 'interleaved' || opts.mode === 'mock') {
    selected = pool;
  }

  const ranked = rankForReview(selected, mastery, missed);
  return shuffle(ranked.slice(0, Math.max(opts.count * 2, opts.count))).slice(0, opts.count);
}

function rankForReview(pool: Question[], mastery: QuestionMastery[], missed: MissedItem[]): Question[] {
  const now = Date.now();
  const mMap = new Map(mastery.map((m) => [m.questionId, m]));
  const miss = new Set(missed.map((m) => m.questionId));
  return [...pool].sort((a, b) => score(b) - score(a));

  function score(q: Question): number {
    const m = mMap.get(q.id);
    let s = Math.random();
    if (miss.has(q.id)) s += 3;
    if (!m) s += 1.5;
    else {
      if (m.dueAt <= now) s += 2;
      s += (1 - m.accuracy) * 2;
    }
    return s;
  }
}

export function weakTopicIds(userId: string, examId: ExamFilter): Set<string> {
  const syllabus = Storage.getSyllabus(userId);
  const topics = TOPICS.filter((t) => examId === 'all' || t.examIds.includes(examId));
  const weak = new Set<string>();
  for (const t of topics) {
    const row = syllabus.find((s) => s.topicId === t.id);
    if (!row || row.attempts < 3 || row.correct / row.attempts < 0.7) weak.add(t.id);
  }
  return weak;
}

export function gradeQuestion(question: Question, selectedIds: string[], fillText?: string): boolean {
  if (question.type === 'fill') {
    const expected = question.choices.filter((c) => c.isCorrect).map((c) => normalizeFill(c.text));
    return expected.includes(normalizeFill(fillText || selectedIds[0] || ''));
  }
  const correct = question.choices.filter((c) => c.isCorrect).map((c) => c.id).sort();
  const got = [...selectedIds].sort();
  return correct.length === got.length && correct.every((id, i) => id === got[i]);
}

function normalizeFill(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function recordAnswer(opts: {
  userId: string;
  question: Question;
  isCorrect: boolean;
  confidence: number;
  mode: DrillMode | string;
  timeMs?: number;
}): void {
  const { userId, question, isCorrect, confidence } = opts;
  const answers = Storage.getAnswers(userId);
  const rec: AnswerRecord = {
    questionId: question.id,
    isCorrect,
    at: Date.now(),
    mode: opts.mode,
    confidence,
    timeMs: opts.timeMs,
  };
  answers.push(rec);
  Storage.setAnswers(userId, answers);

  const mastery = Storage.getMastery(userId);
  let item = mastery.find((m) => m.questionId === question.id);
  if (!item) {
    item = {
      questionId: question.id,
      ease: 2.5,
      intervalDays: 0,
      repetitions: 0,
      dueAt: Date.now(),
      accuracy: 0,
      attempts: 0,
      correct: 0,
      confidence: 3,
      lastQuality: 0,
      lastAttemptAt: 0,
    };
    mastery.push(item);
  }
  item.attempts += 1;
  if (isCorrect) item.correct += 1;
  item.accuracy = item.correct / item.attempts;
  item.confidence = confidence;
  item.lastAttemptAt = Date.now();
  const next = sm2Update(item, qualityFromResult(isCorrect, confidence));
  Object.assign(item, next);
  Storage.setMastery(userId, mastery);

  const syllabus = Storage.getSyllabus(userId);
  let row = syllabus.find((s) => s.topicId === question.topicId);
  if (!row) {
    row = { topicId: question.topicId, attempts: 0, correct: 0, confidence: 3 };
    syllabus.push(row);
  }
  row.attempts += 1;
  if (isCorrect) row.correct += 1;
  row.confidence = confidence;
  Storage.setSyllabus(userId, syllabus);

  const missed = Storage.getMissed(userId);
  let m = missed.find((x) => x.questionId === question.id);
  if (!isCorrect) {
    if (!m) {
      m = { questionId: question.id, wrongCount: 0, redemptionStreak: 0, cleared: false };
      missed.push(m);
    }
    m.wrongCount += 1;
    m.redemptionStreak = 0;
    m.cleared = false;
  } else if (m && !m.cleared) {
    m.redemptionStreak += 1;
    if (m.redemptionStreak >= 3) m.cleared = true;
  }
  Storage.setMissed(userId, missed);
}

export function dueCount(userId: string): number {
  const now = Date.now();
  return Storage.getMastery(userId).filter((m) => m.dueAt <= now).length;
}

export function topicAccuracy(userId: string, topicId: string): { attempts: number; accuracy: number } {
  const row = Storage.getSyllabus(userId).find((s) => s.topicId === topicId);
  if (!row || row.attempts === 0) return { attempts: 0, accuracy: 0 };
  return { attempts: row.attempts, accuracy: row.correct / row.attempts };
}
