import { AUTHORITIES } from '../data/authorities';
import type { Authority, ExamId, Question } from '../types';

/**
 * The one authority a lookup drill expects, or undefined when the question has no mapped authority.
 * A citation alone is not enough: "BLM Manual 2009" fits three binder entries, and many cited works fit none.
 */
export function resolveAuthority(question: Question): Authority | undefined {
  return AUTHORITIES.find((a) => a.id === question.lookupAuthorityId);
}

/**
 * Authorities offered for a question. Includes every exam the question belongs to, so a question shared
 * between exams keeps its expected authority selectable from any of its tracks.
 */
export function lookupOptions(question: Question, examId: ExamId | 'all'): Authority[] {
  if (examId === 'all') return AUTHORITIES;
  return AUTHORITIES.filter((a) => a.examIds.some((id) => id === examId || question.examIds.includes(id)));
}

export function gradeLookup(question: Question, authorityId: string): boolean {
  return resolveAuthority(question)?.id === authorityId;
}
