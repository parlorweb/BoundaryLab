import type { DrillMode, Question } from '../types';

export function strategyTip(question: Question, mode: DrillMode): string {
  const prompt = question.prompt.toLowerCase();
  if (mode === 'lookup' || question.lookupAuthorityId || question.citation) {
    return 'Find the controlling statute, rule, or handbook section first, then answer from that authority.';
  }
  if (
    question.calcProblem ||
    question.numericAnswer !== undefined ||
    (/\d/.test(question.prompt) && /(ft|feet|ch|chain|acre|°|dms|azimuth|bearing)/i.test(question.prompt))
  ) {
    return 'Check units before you compute: chains versus feet, DMS versus decimal degrees, and the sign of latitude or departure.';
  }
  if (/stand for|what does|define|meaning of|acronym|abbreviation/.test(prompt)) {
    return 'Expand the term carefully. Distractors often change one word in an otherwise familiar name.';
  }
  if (question.topicId.startsWith('or2') || question.topicId.startsWith('or4') || question.topicId.startsWith('ps-')) {
    return 'Name the legal test or filing rule, then drop any choice that leaves out a required element.';
  }
  return 'Read the ask, name the controlling rule, and discard choices that answer a different question.';
}
