import { AUTHORITIES } from '../data/authorities';
import type { Authority, ExamId, Question } from '../types';

/** "ORS 105.620" → "ORS 105", "BLM Manual 2009" → "BLM". */
function family(citation: string): string {
  return citation.match(/^(ORS|OAR) \d+/)?.[0] ?? citation.split(' ')[0];
}

function cites(source: string, authority: Authority): boolean {
  const key = family(authority.citation);
  return new RegExp(`(^|[^A-Za-z])${key}(?!\\d)`).test(source);
}

/** Authorities that answer this question. Empty when the bank gives no citation to grade against. */
export function lookupAnswers(question: Question): Authority[] {
  const source = `${question.lookupAuthorityId ?? ''}; ${question.citation ?? ''}`;
  return AUTHORITIES.filter((a) => a.id === question.lookupAuthorityId || cites(source, a));
}

export function lookupOptions(question: Question, examId: ExamId | 'all'): Authority[] {
  const answers = lookupAnswers(question);
  return AUTHORITIES.filter(
    (a) =>
      examId === 'all' ||
      a.examIds.includes(examId) ||
      a.examIds.includes(question.examIds[0]) ||
      answers.includes(a),
  );
}

export function gradeLookup(question: Question, authorityId: string): boolean {
  return lookupAnswers(question).some((a) => a.id === authorityId);
}
