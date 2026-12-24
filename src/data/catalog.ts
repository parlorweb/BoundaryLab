import type { ExamId, Question } from '../types';
import { EXTRA_QUESTIONS } from './extraQuestions';
import { LEGACY_QUESTIONS, LEGACY_RESOURCES } from './legacy';
import { MONUMENTATION_QUESTIONS } from './monumentationQuestions';
import { TOPICS } from './packs';
import { PRIMARY_SOURCE_QUESTIONS } from './primarySourceQuestions';

export const QUESTIONS: Question[] = [
  ...LEGACY_QUESTIONS,
  ...EXTRA_QUESTIONS,
  ...MONUMENTATION_QUESTIONS,
  ...PRIMARY_SOURCE_QUESTIONS,
];
const BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

export const RESOURCES = LEGACY_RESOURCES;

/** Undefined for an id saved before its question was dropped from the bank. */
export function questionById(id: string): Question | undefined {
  return BY_ID.get(id);
}

export function questionsForExam(examId: ExamId | 'all'): Question[] {
  if (examId === 'all') return QUESTIONS;
  return QUESTIONS.filter((q) => q.examIds.includes(examId));
}

export function questionsForTopic(topicId: string): Question[] {
  return QUESTIONS.filter((q) => q.topicId === topicId);
}

export function topicName(topicId: string): string {
  return TOPICS.find((t) => t.id === topicId)?.name ?? topicId;
}
