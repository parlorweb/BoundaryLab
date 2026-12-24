import type { DrillMode, ExamId } from './types';

export type Page = 'dashboard' | 'tracks' | 'quiz' | 'session' | 'calculator' | 'binder' | 'settings';

/** `questionIds` starts a set of exactly those questions, whatever track they belong to. */
export type StartSession = (
  mode: DrillMode,
  count: number,
  timed?: boolean,
  topicId?: string,
  examId?: ExamId | 'all',
  questionIds?: string[],
) => void;
