export type ExamId = 'fs' | 'ps' | 'or';
export type ExamFilter = ExamId | 'all';
export type Difficulty = 1 | 2 | 3 | 4 | 5;
export type QuestionType = 'single' | 'multi' | 'fill';
export type CalculatorId = 'hp35s-rpn' | 'hp35s-alg' | 'casio' | 'ti36x';
export type DrillMode =
  | 'mcq'
  | 'guided'
  | 'lookup'
  | 'trap'
  | 'calc'
  | 'mock'
  | 'clinic'
  | 'review'
  | 'interleaved';

export interface ExamTrack {
  id: ExamFilter;
  name: string;
  fullName: string;
  description: string;
  color: string;
  icon: string;
  format: string;
  handbook: string;
}

export interface Topic {
  id: string;
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
  examIds: ExamId[];
  weight?: number;
  syllabusItem?: number;
}

export interface Concept {
  id: string;
  topicId: string;
  slug: string;
  name: string;
  summary: string;
  formula?: string;
}

export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  choiceKey: string;
}

export interface Walkthrough {
  problemType: string;
  governing: string;
  steps: string[];
  trap: string;
  sanityCheck?: string;
}

export interface MathCheck {
  kind:
    | 'latdep'
    | 'inverse'
    | 'curve'
    | 'vcurve'
    | 'proportion'
    | 'csf'
    | 'dms'
    | 'closure'
    | 'level'
    | 'custom';
  expected: number | string;
  tolerance?: number;
  inputs?: Record<string, number | string>;
}

export interface Question {
  id: string;
  topicId: string;
  examIds: ExamId[];
  difficulty: Difficulty;
  type: QuestionType;
  prompt: string;
  explanation: string;
  hint: string;
  source: string;
  citation?: string | null;
  conceptIds: string[];
  choices: Choice[];
  walkthrough?: Walkthrough;
  trap?: string;
  lookupAuthority?: string;
  mathCheck?: MathCheck;
  calcKind?: string;
}

export interface Resource {
  id: string;
  title: string;
  category: string;
  url: string;
  description: string;
  examIds?: ExamId[];
}

export interface User {
  id: string;
  displayName: string;
  isGuest?: boolean;
}

export interface QuestionMastery {
  questionId: string;
  ease: number;
  intervalDays: number;
  repetitions: number;
  dueAt: number;
  accuracy: number;
  attempts: number;
  correct: number;
  confidence: number;
  lastQuality: number;
  lastAttemptAt: number;
}

export interface SyllabusMastery {
  topicId: string;
  attempts: number;
  correct: number;
  confidence: number;
}

export interface AnswerRecord {
  questionId: string;
  isCorrect: boolean;
  at: number;
  mode: DrillMode | string;
  confidence?: number;
  timeMs?: number;
}

export interface SessionRecord {
  id: string;
  at: number;
  duration: number;
  answers: number;
  correct: number;
  mode: string;
  examId: ExamFilter;
}

export interface MissedItem {
  questionId: string;
  wrongCount: number;
  redemptionStreak: number;
  cleared: boolean;
}

export interface BinderEntry {
  authorityId: string;
  binder: string;
  tab: string;
  notes: string;
}

export interface AppSettings {
  examId: ExamFilter;
  dark: boolean;
  calculator: CalculatorId;
  difficulty: Difficulty;
}

export interface DecisionNode {
  id: string;
  prompt: string;
  detail?: string;
  yes?: string;
  no?: string;
  result?: string;
}

export interface DecisionTree {
  id: string;
  title: string;
  examIds: ExamId[];
  summary: string;
  startId: string;
  nodes: DecisionNode[];
}

export interface Authority {
  id: string;
  label: string;
  citation: string;
  examIds: ExamId[];
  topicId: string;
  where: string;
  keywords: string[];
  summary: string;
}
