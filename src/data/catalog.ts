import type { ExamId, Question } from '../types';
import { EXTRA_QUESTIONS } from './extraQuestions';
import { LEGACY_QUESTIONS, LEGACY_RESOURCES } from './legacy';
import { MONUMENTATION_QUESTIONS } from './monumentationQuestions';
import { TOPICS } from './packs';

export const QUESTIONS: Question[] = [...LEGACY_QUESTIONS, ...EXTRA_QUESTIONS, ...MONUMENTATION_QUESTIONS];
export const RESOURCES = LEGACY_RESOURCES;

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
