import type { DrillMode, ExamId } from './types';

export type Page = 'dashboard' | 'tracks' | 'quiz' | 'session' | 'techniques' | 'calculator' | 'binder' | 'settings';

export type StartSession = (mode: DrillMode, count: number, timed?: boolean, topicId?: string, examId?: ExamId) => void;
