import type { DrillMode, ExamId, ReportReason } from '../types';
import { EXAM_PACKS } from './packs';

const MODES: Record<DrillMode, string> = {
  mcq: 'Multiple Choice',
  guided: 'Guided Step-by-Step',
  interleaved: '15-minute Focused Set',
  lookup: 'Timed Authority Lookup',
  mock: 'Full Timed Mock Exam',
  trap: 'Trap Spotter',
  calc: 'Calculator Speed Drill',
  clinic: 'Mistake Clinic',
  review: 'Review Queue',
  saved: 'Saved Questions',
  missed: 'Missed Questions',
};

export const REASONS: { id: ReportReason; label: string }[] = [
  { id: 'wording', label: 'Typo or wording' },
  { id: 'outdated', label: 'Outdated statute or rule' },
  { id: 'answer', label: 'Answer or math looks wrong' },
  { id: 'diagram', label: 'Diagram issue' },
  { id: 'other', label: 'Other' },
];

/** A session synced from a newer version can carry a mode this one does not know. */
export function modeLabel(mode: DrillMode): string {
  return MODES[mode] ?? 'Practice';
}

export function examLabel(examId: ExamId | 'all'): string {
  return EXAM_PACKS.find((pack) => pack.id === examId)?.name ?? 'All tracks';
}

export function reasonLabel(reason: ReportReason): string {
  return REASONS.find((r) => r.id === reason)?.label ?? 'Other';
}
