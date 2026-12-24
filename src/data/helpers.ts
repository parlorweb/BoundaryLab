import type { AuthorityId, BrassCap, CalcProblem, Choice, Difficulty, ExamId, Question, QuestionType, Walkthrough } from '../types';

export function choices(correct: string, distractors: string[], id: string, slot = 0): Choice[] {
  const all = distractors.slice(0, 3);
  all.splice(slot, 0, correct);
  return all.map((text, i) => ({
    id: `${id}-${i}`,
    choiceKey: String.fromCharCode(65 + i),
    text,
    isCorrect: i === slot,
  }));
}

export function makeQ(opts: {
  id: string;
  examIds: ExamId[];
  topicId: string;
  prompt: string;
  correct: string;
  distractors: string[];
  explanation: string;
  hint: string;
  trap: string;
  authority: string;
  problemType: string;
  steps: string[];
  difficulty?: Difficulty;
  citation?: string;
  source?: string;
  type?: QuestionType;
  calcProblem?: CalcProblem;
  lookupAuthorityId?: AuthorityId;
  numericAnswer?: number;
  numericTolerance?: number;
  cap?: BrassCap;
  /** Bank position of the correct choice, 0 to 3. */
  slot?: number;
}): Question {
  const walkthrough: Walkthrough = {
    problemType: opts.problemType,
    authority: opts.authority,
    steps: opts.steps,
    trap: opts.trap,
  };
  const citation = opts.citation ?? opts.authority;
  return {
    id: opts.id,
    examIds: opts.examIds,
    topicId: opts.topicId,
    syllabusItem: opts.topicId.startsWith('or') ? opts.topicId : undefined,
    difficulty: opts.difficulty ?? 3,
    type: opts.type ?? 'single',
    prompt: opts.prompt,
    explanation: opts.explanation,
    hint: opts.hint,
    source: opts.source ?? citation,
    citation,
    choices: choices(opts.correct, opts.distractors, opts.id, opts.slot),
    conceptIds: [],
    walkthrough,
    trapNote: opts.trap,
    calcProblem: opts.calcProblem,
    lookupAuthorityId: opts.lookupAuthorityId,
    numericAnswer: opts.numericAnswer,
    numericTolerance: opts.numericTolerance,
    cap: opts.cap,
  };
}
