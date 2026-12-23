import type { QuestionMastery } from '../types';

/** SM-2 spaced repetition. Quality is 0–5. */
export function sm2Update(
  prev: Pick<QuestionMastery, 'ease' | 'intervalDays' | 'repetitions'> | null,
  quality: number,
  now = Date.now(),
): Pick<QuestionMastery, 'ease' | 'intervalDays' | 'repetitions' | 'dueAt' | 'lastQuality'> {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  let ease = prev?.ease ?? 2.5;
  let intervalDays = prev?.intervalDays ?? 0;
  let repetitions = prev?.repetitions ?? 0;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 6;
    else intervalDays = Math.max(1, Math.round(intervalDays * ease));
    repetitions += 1;
  }

  ease = ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (ease < 1.3) ease = 1.3;

  const dueAt = now + intervalDays * 24 * 60 * 60 * 1000;
  return { ease, intervalDays, repetitions, dueAt, lastQuality: q };
}

export function qualityFromResult(isCorrect: boolean, confidence: number): number {
  const c = Math.max(1, Math.min(5, Math.round(confidence)));
  if (!isCorrect) return c <= 2 ? 1 : 2;
  if (c <= 2) return 3;
  if (c === 3) return 4;
  return 5;
}

export function isDue(item: QuestionMastery, now = Date.now()): boolean {
  return item.dueAt <= now;
}

export function masteryScore(item: QuestionMastery): number {
  if (item.attempts === 0) return 0;
  const acc = item.correct / item.attempts;
  const recencyBoost = item.repetitions >= 3 ? 0.15 : 0;
  return Math.max(0, Math.min(1, acc * 0.85 + recencyBoost));
}

export function leitnerBox(item: QuestionMastery): 1 | 2 | 3 | 4 | 5 {
  if (item.repetitions <= 0) return 1;
  if (item.repetitions === 1) return 2;
  if (item.repetitions === 2) return 3;
  if (item.repetitions === 3) return 4;
  return 5;
}
