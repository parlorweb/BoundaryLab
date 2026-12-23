import type { Choice, Difficulty, ExamId, Question, QuestionType, Walkthrough } from '../types';

export function mcq(
  id: string,
  topicId: string,
  examIds: ExamId[],
  difficulty: Difficulty,
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  explanation: string,
  extra: Partial<Question> = {},
): Question {
  const choices: Choice[] = [
    { id: `${id}-a`, choiceKey: 'A', text: correct, isCorrect: true },
    { id: `${id}-b`, choiceKey: 'B', text: wrong[0], isCorrect: false },
    { id: `${id}-c`, choiceKey: 'C', text: wrong[1], isCorrect: false },
    { id: `${id}-d`, choiceKey: 'D', text: wrong[2], isCorrect: false },
  ];
  return {
    id,
    topicId,
    examIds,
    difficulty,
    type: 'single',
    prompt,
    explanation,
    hint: extra.hint || extra.walkthrough?.governing || 'Identify the problem type, then apply the governing rule.',
    source: extra.source || 'BoundaryLab 2',
    citation: extra.citation,
    conceptIds: extra.conceptIds || [],
    choices,
    walkthrough: extra.walkthrough,
    trap: extra.trap,
    lookupAuthority: extra.lookupAuthority,
    mathCheck: extra.mathCheck,
    calcKind: extra.calcKind,
  };
}

export function walk(
  problemType: string,
  governing: string,
  steps: string[],
  trap: string,
  sanityCheck?: string,
): Walkthrough {
  return { problemType, governing, steps, trap, sanityCheck };
}

export function fillQ(
  id: string,
  topicId: string,
  examIds: ExamId[],
  difficulty: Difficulty,
  prompt: string,
  answer: string,
  explanation: string,
  extra: Partial<Question> = {},
): Question {
  return {
    id,
    topicId,
    examIds,
    difficulty,
    type: 'fill' as QuestionType,
    prompt,
    explanation,
    hint: extra.hint || 'Enter the computed value or short phrase.',
    source: extra.source || 'BoundaryLab 2',
    citation: extra.citation,
    conceptIds: extra.conceptIds || [],
    choices: [{ id: `${id}-ans`, choiceKey: 'Ans', text: answer, isCorrect: true }],
    walkthrough: extra.walkthrough,
    trap: extra.trap,
    lookupAuthority: extra.lookupAuthority,
    mathCheck: extra.mathCheck,
    calcKind: extra.calcKind,
  };
}
