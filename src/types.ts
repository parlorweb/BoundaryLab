export type ExamId = 'fs' | 'ps' | 'or';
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

export type QuestionType = 'single' | 'multi' | 'fill';
export type Difficulty = 1 | 2 | 3 | 4 | 5;

export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  choiceKey: string;
}

export interface Walkthrough {
  problemType: string;
  authority: string;
  steps: string[];
  trap: string;
}

export interface Question {
  id: string;
  examIds: ExamId[];
  topicId: string;
  syllabusItem?: string;
  difficulty: Difficulty;
  type: QuestionType;
  prompt: string;
  explanation: string;
  hint: string;
  source: string;
  citation?: string;
  choices: Choice[];
  conceptIds: string[];
  walkthrough: Walkthrough;
  trapNote?: string;
  calcKind?: string;
  lookupAuthorityId?: string;
  numericAnswer?: number;
  numericTolerance?: number;
}

export interface Topic {
  id: string;
  examId: ExamId;
  slug: string;
  name: string;
  description: string;
  weight?: number;
  sortOrder: number;
}

export interface ExamPack {
  id: ExamId;
  name: string;
  fullName: string;
  description: string;
  durationMin: number;
  questionCount: number;
  openBook: boolean;
  color: string;
}

export interface Concept {
  id: string;
  topicId: string;
  name: string;
  summary: string;
  formula?: string;
}

export interface Resource {
  id: string;
  title: string;
  category: string;
  url: string;
  description: string;
  examIds: ExamId[];
}

export interface QuestionProgress {
  questionId: string;
  examId: ExamId;
  attempts: number;
  correct: number;
  confidence: number;
  ease: number;
  intervalDays: number;
  repetitions: number;
  dueAt: string;
  lastQuality: number;
  lastSeenAt: string;
  missed: boolean;
}

export interface SyllabusMastery {
  itemId: string;
  attempts: number;
  correct: number;
  confidenceSum: number;
}

export interface SessionRecord {
  id: string;
  examId: ExamId | 'all';
  mode: DrillMode;
  startedAt: string;
  endedAt?: string;
  total: number;
  correct: number;
}

export interface BinderEntry {
  authorityId: string;
  binder: string;
  tab: string;
  notes: string;
}

export interface AppSettings {
  displayName: string;
  calculator: CalculatorId;
  dark: boolean;
  selectedExam: ExamId | 'all';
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
  examIds: ExamId[];
  label: string;
  citation: string;
  where: string;
  keywords: string[];
  summary: string;
}

export interface CalcDrill {
  id: string;
  kind: string;
  title: string;
  prompt: string;
  answer: number;
  unit: string;
  tolerance: number;
  explanation: string;
  examIds: ExamId[];
}
