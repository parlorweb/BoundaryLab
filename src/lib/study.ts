import { questionById, topicName } from '../data/catalog';
import { examLabel, reasonLabel } from '../data/labels';
import { EXAM_PACKS } from '../data/packs';
import type { ExamId, Question, QuestionReport, ReportReason, SessionRecord } from '../types';
import { resolveAuthority } from './lookup';
import { Storage } from './storage';

/** `crypto.randomUUID` is missing on plain http, which is how a phone reaches a dev server. */
function newId(): string {
  return [...crypto.getRandomValues(new Uint8Array(12))].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function questionsById(ids: string[]): Question[] {
  return ids.map(questionById).filter((q) => q !== undefined);
}

export function citationOf(question: Question): string | undefined {
  return question.citation ?? resolveAuthority(question)?.citation ?? question.walkthrough.authority;
}

// ---------- Bookmarks ----------

/** Newest first. Skips questions since dropped from the bank. */
export function savedQuestions(): Question[] {
  return questionsById(Storage.getSavedQuestionIds()).reverse();
}

export function isSaved(questionId: string): boolean {
  return Storage.getSavedQuestionIds().includes(questionId);
}

export function toggleSaved(questionId: string): void {
  const ids = Storage.getSavedQuestionIds();
  Storage.saveSavedQuestionIds(ids.includes(questionId) ? ids.filter((id) => id !== questionId) : [...ids, questionId]);
}

// ---------- Session history ----------

/** The track a finished set belongs to. A bookmark drill can hold questions from outside the selected track. */
export function trackOf(questions: Question[], examId: ExamId | 'all'): ExamId | 'all' {
  const holds = (id: ExamId) => questions.every((q) => q.examIds.includes(id));
  if (examId === 'all' || holds(examId)) return examId;
  return EXAM_PACKS.find((pack) => holds(pack.id))?.id ?? 'all';
}

/** Saves a finished session, or nothing when no question was answered. */
export function recordSession({ questions, results, examId, mode, topicId, startedAt, endedAt = new Date() }: {
  questions: Question[];
  results: Record<string, boolean>;
  examId: ExamId | 'all';
  mode: SessionRecord['mode'];
  topicId?: string;
  startedAt: Date;
  endedAt?: Date;
}): SessionRecord | null {
  if (Object.keys(results).length === 0) return null;
  const missedQuestionIds = questions.filter((q) => !results[q.id]).map((q) => q.id);
  const record: SessionRecord = {
    id: newId(),
    examId: trackOf(questions, examId),
    mode,
    ...(topicId && { topicId }),
    startedAt: startedAt.toISOString(),
    endedAt: endedAt.toISOString(),
    durationSeconds: Math.max(0, Math.round((endedAt.getTime() - startedAt.getTime()) / 1000)),
    total: questions.length,
    correct: questions.length - missedQuestionIds.length,
    missedQuestionIds,
  };
  Storage.saveSessions([record, ...Storage.getSessions()].sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt)));
  return record;
}

// ---------- Reports ----------

/** Newest first. */
export function openReports(): QuestionReport[] {
  return Storage.getQuestionReports().filter((report) => !report.resolved);
}

export function reportQuestion(questionId: string, reason: ReportReason, note: string): void {
  const report: QuestionReport = { id: newId(), questionId, reason, note: note.trim(), createdAt: new Date().toISOString() };
  Storage.saveQuestionReports([report, ...Storage.getQuestionReports()]);
}

export function resolveReport(id: string): void {
  Storage.saveQuestionReports(Storage.getQuestionReports().map((r) => (r.id === id ? { ...r, resolved: true } : r)));
}

/** Plain text to paste into an email or an issue. */
export function reportSummary(reports: QuestionReport[]): string {
  const entries = reports.map((report, i) => {
    const question = questionById(report.questionId);
    const citation = question && citationOf(question);
    return [
      `${i + 1}. ${report.questionId}: ${reasonLabel(report.reason)}`,
      report.note && `Note: ${report.note}`,
      `Flagged: ${report.createdAt.slice(0, 10)}`,
      question && `Topic: ${question.examIds.map(examLabel).join(', ')}, ${topicName(question.topicId)}`,
      citation && `Authority: ${citation}`,
      `Question: ${question?.prompt ?? 'No longer in the question bank.'}`,
    ].filter(Boolean).join('\n');
  });
  return [`BoundaryLab flagged questions (${reports.length})`, ...entries].join('\n\n');
}
