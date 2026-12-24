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
  | 'interleaved'
  /** Sets built from a list of question ids rather than from a track: bookmarks, and one session's misses. */
  | 'saved'
  | 'missed';

export type QuestionType = 'single' | 'multi' | 'fill';
export type Difficulty = 1 | 2 | 3 | 4 | 5;

/** Ids of the authorities in `data/authorities.ts` that a lookup drill can ask for. */
export type AuthorityId =
  | 'blm-lost'
  | 'blm-single'
  | 'blm-double'
  | 'blm-monument'
  | 'blm-marking'
  | 'blm-accessories'
  | 'ors-92'
  | 'ors-93'
  | 'ors-209'
  | 'ors-368'
  | 'ors-672'
  | 'oar-820'
  | 'ors-105'
  | 'ors-12'
  | 'wattles'
  | 'ocrs'
  | 'fs-handbook';

/**
 * The numerical givens of a calculation, used to generate keystrokes for that exact problem.
 * Angles are decimal degrees, azimuths run clockwise from north, and grades are decimal, not percent.
 */
export type CalcProblem =
  | { kind: 'dms'; deg: number; min: number; sec: number }
  | { kind: 'latdep'; azimuth: number; distance: number }
  | { kind: 'inverse'; from: { n: number; e: number }; to: { n: number; e: number } }
  | { kind: 'curve'; radius: number; delta: number }
  | { kind: 'proportion'; recordNear: number; recordTotal: number; measuredTotal: number }
  | { kind: 'csf'; solve: 'factor'; gridScale: number; elevationFactor: number }
  | { kind: 'csf'; solve: 'ground'; gridDistance: number; csf: number }
  | { kind: 'vcurve'; solve: 'elevation'; pvcElev: number; g1: number; g2: number; length: number; x: number }
  | { kind: 'vcurve'; solve: 'turning-point'; g1: number; g2: number; length: number }
  | { kind: 'closure'; sumLat: number; sumDep: number }
  | { kind: 'level'; solve: 'elevation'; benchmark: number; backsight: number; foresight: number }
  | { kind: 'level'; solve: 'misclosure'; sumBacksights: number; sumForesights: number };

/**
 * The marks on a monument cap, placed as they are stamped: read from the south side with north at the top.
 * `north` and `south` lists run top to bottom, above and below any section numbers in the quadrants.
 */
export interface BrassCap {
  north?: string[];
  nw?: string[];
  ne?: string[];
  west?: string;
  center?: string[];
  east?: string;
  sw?: string[];
  se?: string[];
  south?: string[];
  year: string;
  /** Lines scribed across the cap. `teeSouth` is an east-west line met from the south. */
  lines?: 'cross' | 'eastWest' | 'teeSouth';
  /** Azimuth clockwise from north. */
  arrow?: { azimuth: number; label?: string };
}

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
  calcProblem?: CalcProblem;
  lookupAuthorityId?: AuthorityId;
  cap?: BrassCap;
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
  /** Set when the session was limited to one topic. */
  topicId?: string;
  startedAt: string;
  endedAt?: string;
  durationSeconds?: number;
  /** Questions in the set. */
  total: number;
  correct: number;
  /** Answered wrongly, or left blank when time ran out. */
  missedQuestionIds?: string[];
}

export type ReportReason = 'wording' | 'outdated' | 'answer' | 'diagram' | 'other';

/** Something the user thinks is wrong with a question. Not the pacing flag inside a session. */
export interface QuestionReport {
  id: string;
  questionId: string;
  reason: ReportReason;
  note: string;
  createdAt: string;
  /** Only ever goes from unset to true, so two devices cannot disagree about it. */
  resolved?: boolean;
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
  selectedExam: ExamId | 'all';
}

export type Theme = 'light' | 'dark';

/** What an account and a backup file carry between devices. `toRow` in lib/sync maps it to a `user_study_state` row. */
export interface StudyState {
  /** Keyed by `Storage.progressKey`, so one question keeps separate records per exam. */
  progress: Record<string, QuestionProgress>;
  sessions: SessionRecord[];
  binder: Record<string, BinderEntry>;
  settings: Partial<AppSettings>;
  /** `system` means no choice was made and the app follows the device. */
  theme: Theme | 'system';
  /** Bookmarks, oldest first. */
  savedQuestionIds: string[];
  questionReports: QuestionReport[];
}

export interface Authority {
  id: AuthorityId;
  examIds: ExamId[];
  label: string;
  citation: string;
  where: string;
  keywords: string[];
  summary: string;
}

export interface CalcDrill {
  id: string;
  problem: CalcProblem;
  title: string;
  prompt: string;
  answer: number;
  unit: string;
  tolerance: number;
  explanation: string;
  examIds: ExamId[];
}
